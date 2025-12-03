"use client";

import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useLanguage } from "../contexts/LanguageContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
    const { user, signOut } = useAuth();
    const { t, toggleLanguage, language } = useLanguage();
    const [showDropdown, setShowDropdown] = useState(false);
    const router = useRouter();
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowDropdown(false);
            }
        }

        if (showDropdown) {
            document.addEventListener("mousedown", handleClickOutside);
            return () => document.removeEventListener("mousedown", handleClickOutside);
        }
    }, [showDropdown]);

    const handleLogout = async () => {
        await signOut();
        setShowDropdown(false);
        router.push("/");
        router.refresh();
    };

    return (
        <nav className="absolute backdrop-blur-sm top-0 left-0 right-0 z-50 flex justify-between items-center py-6 px-8 lg:px-16 text-white">
            {/* Left: Logo + Menu */}
            <div className="flex items-center gap-12">
                {/* Glowing Logo */}
                <Link href="/" className="flex items-center gap-4">
                    <div className="relative">
                        {/* Cyan ring logo */}
                        <div className="w-12 h-12 rounded-full border-2 border-cyan-400 flex items-center justify-center
                            shadow-lg shadow-cyan-500/50
                            animate-pulse">
                            <div className="w-8 h-8 rounded-full bg-cyan-400 blur-md absolute" />
                            <span className="text-xl font-black z-10">АП</span>
                        </div>
                    </div>

                    <h1
                        className="text-2xl font-black tracking-wider"
                        style={{
                            textShadow: `
                 0 0 10px #0ff,
  0 0 20px #0ff,
  0 0 40px #0ff
              `
                        }}
                    >
                        ARPENOV PROJECT
                    </h1>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-10 text-sm font-medium tracking-wider">
                    <a href="#" className="hover:text-cyan-300 transition-all duration-300
                                relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px
                                after:bg-cyan-400 after:transition-all hover:after:w-full">
                        {t('homeLink')}
                    </a>
                    <a href="#About" className="hover:text-cyan-300 transition-all duration-300
                                relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px
                                after:bg-cyan-400 after:transition-all hover:after:w-full">
                        {t('aboutLink')}
                    </a>
                    <a href="#Map" className="hover:text-cyan-300 transition-all duration-300
                                relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px
                                after:bg-cyan-400 after:transition-all hover:after:w-full">
                        {t('mapLink')}
                    </a>
                    <a href="#Analytics" className="hover:text-cyan-300 transition-all duration-300
                                relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px
                                after:bg-cyan-400 after:transition-all hover:after:w-full">
                        {t('results')}
                    </a>
                </div>
            </div>

            {/* Right: Language + Login/User Menu */}
            <div className="flex items-center gap-4">
                {/* Language Switcher */}
                <button
                    onClick={toggleLanguage}
                    className="px-5 py-2 border border-cyan-400 rounded-full text-cyan-300 text-sm font-medium
                     hover:bg-cyan-400/10 hover:text-white hover:shadow-lg hover:shadow-cyan-500/50
                     transition-all duration-300 backdrop-blur-sm"
                >
                    {t('language')}
                </button>

                {/* User Menu or Login Button */}
                {user ? (
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setShowDropdown(!showDropdown)}
                            className="px-7 py-3 bg-cyan-500/20 border border-cyan-400 rounded-full text-white font-medium
                                     hover:bg-cyan-500 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/50
                                     transition-all duration-400 backdrop-blur-sm
                                     relative overflow-hidden group flex items-center gap-2"
                        >
                            <span className="relative z-10">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                </svg>
                            </span>
                            <span className="relative z-10 hidden sm:inline">
                                {user.email?.split("@")[0]}
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500
                                          translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                        </button>

                        {/* Dropdown Menu */}
                        {showDropdown && (
                            <div className="absolute right-0 mt-2 w-56 bg-slate-800/95 backdrop-blur-xl rounded-lg
                                          shadow-2xl border border-cyan-500/20 overflow-hidden">
                                <div className="p-4 border-b border-cyan-500/20">
                                    <p className="text-sm text-slate-400">{t('loggedInAs')}</p>
                                    <p className="text-white font-medium truncate">{user.email}</p>
                                </div>

                                <div className="py-2">
                                    <Link
                                        href="/admin"
                                        onClick={() => setShowDropdown(false)}
                                        className="block px-4 py-2 text-sm text-slate-300 hover:bg-cyan-500/10
                                                 hover:text-cyan-300 transition-colors"
                                    >
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            {t('adminPanel')}
                                        </div>
                                    </Link>

                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-red-500/10
                                                 hover:text-red-400 transition-colors"
                                    >
                                        <div className="flex items-center gap-2">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                            </svg>
                                            {t('logout')}
                                        </div>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <Link
                        href="/login"
                        className="px-7 py-3 bg-cyan-500/20 border border-cyan-400 rounded-full text-white font-medium
                                 hover:bg-cyan-500 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/50
                                 transition-all duration-400 backdrop-blur-sm
                                 relative overflow-hidden group"
                    >
                        <span className="relative z-10">{t('login')}</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500
                                      translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                    </Link>
                )}
            </div>
        </nav>
    );
}