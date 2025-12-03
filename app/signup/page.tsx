"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../lib/SupabaseClient";

export default function SignupPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [fullName, setFullName] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSignup(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Пароли не совпадают");
            return;
        }

        if (password.length < 6) {
            setError("Пароль должен содержать минимум 6 символов");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch("/api/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, full_name: fullName }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Ошибка регистрации");
                setLoading(false);
                return;
            }

            // Redirect to login page after successful signup
            router.push("/login");
        } catch (err) {
            setError("Произошла ошибка. Попробуйте еще раз.");
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-4">
            {/* Animated background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -top-48 -left-48 animate-pulse" />
                <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse delay-1000" />
            </div>

            <div className="relative w-full max-w-md">
                {/* Glowing card */}
                <div className="bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-cyan-500/20 p-8">
                    {/* Logo */}
                    <div className="flex justify-center mb-8">
                        <div className="w-16 h-16 rounded-full border-2 border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/50 animate-pulse">
                            <div className="w-12 h-12 rounded-full bg-cyan-400 blur-md absolute" />
                            <span className="text-2xl font-black z-10 text-white">АП</span>
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold text-center text-white mb-2">
                        Регистрация
                    </h1>
                    <p className="text-center text-slate-400 mb-8">
                        Создайте новую учетную запись
                    </p>

                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSignup} className="space-y-6">
                        <div>
                            <label htmlFor="fullName" className="block text-sm font-medium text-slate-300 mb-2">
                                ФИО
                            </label>
                            <input
                                id="fullName"
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-slate-900/50 border border-cyan-500/30 rounded-lg 
                                         text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 
                                         focus:ring-2 focus:ring-cyan-400/20 transition-all"
                                placeholder="Иванов Иван"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-slate-900/50 border border-cyan-500/30 rounded-lg 
                                         text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 
                                         focus:ring-2 focus:ring-cyan-400/20 transition-all"
                                placeholder="your@email.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                                Пароль
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-slate-900/50 border border-cyan-500/30 rounded-lg 
                                         text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 
                                         focus:ring-2 focus:ring-cyan-400/20 transition-all"
                                placeholder="••••••••"
                            />
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-300 mb-2">
                                Подтвердите пароль
                            </label>
                            <input
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 bg-slate-900/50 border border-cyan-500/30 rounded-lg 
                                         text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 
                                         focus:ring-2 focus:ring-cyan-400/20 transition-all"
                                placeholder="••••••••"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium 
                                     rounded-lg hover:shadow-xl hover:shadow-cyan-500/50 transition-all duration-300 
                                     disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                        >
                            <span className="relative z-10">
                                {loading ? "Регистрация..." : "Зарегистрироваться"}
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-400 
                                          translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-slate-400 text-sm">
                            Уже есть аккаунт?{" "}
                            <Link href="/login" className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors">
                                Войти
                            </Link>
                        </p>
                    </div>

                    <div className="mt-6 text-center">
                        <Link href="/" className="text-slate-500 hover:text-slate-400 text-sm transition-colors">
                            ← Вернуться на главную
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
