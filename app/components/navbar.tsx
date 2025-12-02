"use client";

import React from "react";

export default function Navbar() {
    return (
        <nav className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center py-6 px-8 lg:px-16 text-white">
            {/* Left: Logo + Menu */}
            <div className="flex items-center gap-12">
                {/* Glowing Logo */}
                <div className="flex items-center gap-4">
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
                </div>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-10 text-sm font-medium tracking-wider">
                    <a href="#" className="hover:text-cyan-300 transition-all duration-300 
                                relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px 
                                after:bg-cyan-400 after:transition-all hover:after:w-full">
                        ЕАСТЫ БЕТ
                    </a>
                    <a href="#" className="hover:text-cyan-300 transition-all duration-300 
                                relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px 
                                after:bg-cyan-400 after:transition-all hover:after:w-full">
                        ДОКТОРАНТ
                    </a>
                    <a href="#" className="hover:text-cyan-300 transition-all duration-300 
                                relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px 
                                after:bg-cyan-400 after:transition-all hover:after:w-full">
                        ЗӘРТЕУ-ҚҰМЫСЫ
                    </a>
                    <a href="#" className="hover:text-cyan-300 transition-all duration-300 
                                relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px 
                                after:bg-cyan-400 after:transition-all hover:after:w-full">
                        НӘТИЖЕЛЕР
                    </a>
                </div>
            </div>

            {/* Right: Language + Login */}
            <div className="flex items-center gap-4">
                {/* Language Switcher */}
                <button
                    className="px-5 py-2 border border-cyan-400 rounded-full text-cyan-300 text-sm font-medium
                     hover:bg-cyan-400/10 hover:text-white hover:shadow-lg hover:shadow-cyan-500/50
                     transition-all duration-300 backdrop-blur-sm"
                >
                    ҚАЗ
                </button>

                {/* Login Button */}
                <button
                    className="px-7 py-3 bg-cyan-500/20 border border-cyan-400 rounded-full text-white font-medium
                     hover:bg-cyan-500 hover:border-cyan-300 hover:shadow-xl hover:shadow-cyan-500/50
                     transition-all duration-400 backdrop-blur-sm
                     relative overflow-hidden group"
                >
                    <span className="relative z-10">ВХОД</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 
                          translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
                </button>
            </div>
        </nav>
    );
}