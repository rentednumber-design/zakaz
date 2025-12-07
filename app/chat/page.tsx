"use client";

import { useState, useRef, useEffect } from "react";
import Navbar from "../components/navbar";
import { useLanguage } from "../contexts/LanguageContext";
import { Bot, Send, Sparkles, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ChatPage() {
    const { t } = useLanguage();
    const [question, setQuestion] = useState("");
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState<{ role: "user" | "assistant"; content: string }[]>([]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [history, loading]);

    async function handleAsk(query?: string) {
        const inputQuestion = query || question;
        if (!inputQuestion.trim()) return;

        setQuestion("");
        setLoading(true);
        setHistory(prev => [...prev, { role: "user", content: inputQuestion }]);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question: inputQuestion }),
            });
            const data = await res.json();

            if (data.answer) {
                setHistory(prev => [...prev, { role: "assistant", content: data.answer }]);
            } else {
                setHistory(prev => [...prev, { role: "assistant", content: t('chatError') }]);
            }
        } catch (error) {
            console.error(error);
            setHistory(prev => [...prev, { role: "assistant", content: t('chatGenericError') }]);
        } finally {
            setLoading(false);
        }
    }

    const suggestions = [
        t('suggestion1'),
        t('suggestion2'),
        t('suggestion3')
    ];

    return (
        <div className="flex flex-col h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
            <Navbar />

            <main className="flex-1 flex flex-col relative overflow-hidden pt-20">
                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto custom-scrollbar px-4 pb-32">
                    <div className="max-w-3xl mx-auto w-full">
                        {history.length === 0 ? (
                            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in zoom-in duration-500">
                                <div className="relative">
                                    <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-xl animate-pulse"></div>
                                    <div className="relative bg-slate-900 p-6 rounded-3xl border border-slate-800 shadow-2xl">
                                        <Bot className="w-16 h-16 text-cyan-400" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                                        {t('chatWelcomeTitle')}
                                    </h1>
                                    <p className="text-slate-400 text-lg">
                                        {t('chatWelcomeSubtitle')}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-2xl mt-8">
                                    {suggestions.map((suggestion, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleAsk(suggestion)}
                                            className="group flex flex-col items-start p-4 bg-slate-900/50 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/30 rounded-xl transition-all duration-200 text-left"
                                        >
                                            <Sparkles className="w-5 h-5 text-cyan-500 mb-2 group-hover:scale-110 transition-transform" />
                                            <span className="text-sm text-slate-300 group-hover:text-cyan-100 line-clamp-2">
                                                {suggestion}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-6 py-8">
                                {history.map((msg, idx) => (
                                    <div
                                        key={idx}
                                        className={`flex gap-4 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                                    >
                                        {msg.role === "assistant" && (
                                            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 flex-shrink-0 mt-1">
                                                <Bot className="w-5 h-5 text-cyan-400" />
                                            </div>
                                        )}

                                        <div
                                            className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${msg.role === "user"
                                                ? "bg-cyan-600/10 text-cyan-50 border border-cyan-500/20 rounded-tr-sm"
                                                : "bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-sm"
                                                } prose prose-invert prose-sm max-w-none leading-relaxed text-[15px]`}
                                        >
                                            <ReactMarkdown
                                                remarkPlugins={[remarkGfm]}
                                                components={{
                                                    a: ({ node, ...props }) => (
                                                        <a {...props} className="text-cyan-400 hover:underline" target="_blank" rel="noopener noreferrer" />
                                                    ),
                                                    p: ({ node, ...props }) => (
                                                        <p {...props} className="mb-2 last:mb-0" />
                                                    ),
                                                    ul: ({ node, ...props }) => (
                                                        <ul {...props} className="list-disc list-inside mb-2 space-y-1" />
                                                    ),
                                                    ol: ({ node, ...props }) => (
                                                        <ol {...props} className="list-decimal list-inside mb-2 space-y-1" />
                                                    ),
                                                    code: ({ node, inline, className, children, ...props }: any) => {
                                                        return inline ? (
                                                            <code className="bg-slate-800 px-1 py-0.5 rounded text-cyan-200 text-sm" {...props}>
                                                                {children}
                                                            </code>
                                                        ) : (
                                                            <div className="relative my-4 rounded-lg overflow-hidden bg-slate-950 border border-slate-800">
                                                                <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
                                                                    <span className="text-xs text-slate-400">Code</span>
                                                                </div>
                                                                <div className="p-4 overflow-x-auto">
                                                                    <code className="text-sm text-slate-300 font-mono" {...props}>
                                                                        {children}
                                                                    </code>
                                                                </div>
                                                            </div>
                                                        );
                                                    },
                                                }}
                                            >
                                                {msg.content}
                                            </ReactMarkdown>
                                        </div>

                                        {msg.role === "user" && (
                                            <div className="w-8 h-8 rounded-full bg-cyan-900/30 flex items-center justify-center border border-cyan-500/30 flex-shrink-0 mt-1">
                                                <User className="w-5 h-5 text-cyan-400" />
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {loading && (
                                    <div className="flex gap-4 justify-start">
                                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 flex-shrink-0">
                                            <Bot className="w-5 h-5 text-cyan-400" />
                                        </div>
                                        <div className="bg-slate-900 px-4 py-3 rounded-2xl rounded-tl-sm border border-slate-800 flex items-center space-x-2">
                                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>
                        )}
                    </div>
                </div>

                {/* Input Area */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-950 via-slate-950 to-transparent pt-10 pb-6 px-4">
                    <div className="max-w-3xl mx-auto">
                        <div className="relative group ">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition duration-500"></div>
                            <div className="relative flex items-center bg-slate-900 border  border-slate-800 rounded-2xl shadow-2xl focus-within:border-cyan-500/50 focus-within:ring-1 focus-within:ring-cyan-500/20 transition-all">
                                <input
                                    type="text"
                                    value={question}
                                    onChange={(e) => setQuestion(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && handleAsk()}
                                    placeholder={t('chatPlaceholder')}
                                    className="w-full outline-none bg-transparent border-none py-4 pl-5 pr-14 text-slate-200 focus:ring-0 placeholder:text-slate-500"
                                    disabled={loading}
                                    autoFocus
                                />
                                <button
                                    onClick={() => handleAsk()}
                                    disabled={loading || !question.trim()}
                                    className="absolute right-2 p-2 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-0 disabled:hover:bg-cyan-600 text-white rounded-xl transition-all duration-200 transform hover:scale-105 active:scale-95"
                                >
                                    <Send className="w-5 h-5" />
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
