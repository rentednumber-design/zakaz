// src/components/Modal.tsx
import React, { ReactNode } from "react";

interface ModalProps {
    children: ReactNode;
    onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ children, onClose }) => {
    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                background: "rgba(0,0,0,0.5)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000,
            }}
            onClick={onClose}
        >
            <div
                style={{
                    background: "#fff",
                    padding: "20px",
                    borderRadius: "8px",
                    maxWidth: "90%",
                    maxHeight: "80%",
                    overflowY: "auto",
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    style={{
                        float: "right",
                        border: "none",
                        background: "transparent",
                        fontSize: "18px",
                        cursor: "pointer",
                    }}
                >
                    &times;
                </button>
                {children}
            </div>
        </div>
    );
};

export default Modal;
