// src/components/Modal.tsx
import React, { ReactNode, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface ModalProps {
    children: ReactNode;
    onClose: () => void;
    isOpen: boolean;
    title?: string;
    closeOnBackdrop?: boolean;
    closeOnEsc?: boolean;
}

const Modal: React.FC<ModalProps> = ({
    children,
    onClose,
    isOpen,
    title,
    closeOnBackdrop = true,
    closeOnEsc = true,
}) => {
    const backdropRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const previousFocus = useRef<HTMLElement | null>(null);

    // ESC key
    useEffect(() => {
        if (!isOpen || !closeOnEsc) return;
        const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", handler);
        return () => document.removeEventListener("keydown", handler);
    }, [isOpen, closeOnEsc, onClose]);

    // Focus trap + restore focus
    useEffect(() => {
        if (!isOpen) return;

        previousFocus.current = document.activeElement as HTMLElement;
        contentRef.current?.focus();

        const focusable = contentRef.current?.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        const trap = (e: KeyboardEvent) => {
            if (e.key !== "Tab") return;
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", trap);
        return () => {
            document.removeEventListener("keydown", trap);
            previousFocus.current?.focus();
        };
    }, [isOpen]);

    // Prevent body scroll
    useEffect(() => {
        if (isOpen) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }
        return () => document.body.classList.remove("overflow-hidden");
    }, [isOpen]);

    if (!isOpen) return null;

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (closeOnBackdrop && e.target === backdropRef.current) onClose();
    };

    return createPortal(
        <div
            ref={backdropRef}
            className="fixed inset-0 z-50 bg-transparent flex items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={handleBackdropClick}
            aria-modal="true"
            role="dialog"
            aria-labelledby={title ? "modal-title" : undefined}
        >
            {/* Dark blurred backdrop */}
            <div className="absolute inset-0  backdrop-blur-xl" />

            {/* Modal card - frosted glass */}
            <div
                ref={contentRef}
                tabIndex={-1}
                className="
          relative w-full max-w-lg
          bg-black/30 backdrop-blur-2xl
          border border-white/20
          rounded-2xl shadow-2xl
          max-h-[90vh] overflow-y-auto
          animate-in zoom-in-95 duration-300 ease-out
        "
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    aria-label="Close modal"
                    className="
            absolute top-4 right-4 z-10
            w-10 h-10 rounded-full
            bg-black/10 hover:bg-black/20
            flex items-center justify-center
            text-3xl text-gray-700 font-light
            transition-all hover:scale-110
          "
                >
                    ×
                </button>

                {/* Title */}
                {title && (
                    <h2
                        id="modal-title"
                        className="text-2xl font-semibold text-slate-900 pr-16 pt-8 pb-2 px-8"
                    >
                        {title}
                    </h2>
                )}

                {/* Content */}
                <div className={title ? "px-8 pb-8" : "p-8"}>
                    {children}
                </div>
            </div>
        </div>,
        document.body
    );
};

export default Modal;