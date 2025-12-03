"use client";

import { useState } from "react";
import Navbar from "../components/navbar";

export default function ChatPage() {
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState<{ role: "user" | "assistant"; content: string }[]>([]);

    async function handleAsk() {
        if (!question.trim()) return;

        const userQuestion = question;
        setQuestion("");
        setLoading(true);
        setHistory(prev => [...prev, { role: "user", content: userQuestion }]);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ question: userQuestion }),
            });
            const data = await res.json();

            if (data.answer) {
                setAnswer(data.answer);
                setHistory(prev => [...prev, { role: "assistant", content: data.answer }]);
            } else {
                setHistory(prev => [...prev, { role: "assistant", content: "Sorry, I encountered an error." }]);
            }
        } catch (error) {
            console.error(error);
            setHistory(prev => [...prev, { role: "assistant", content: "Sorry, something went wrong." }]);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
            <Navbar />

            <main className="container mx-auto px-4 py-12 max-w-4xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 mb-4">
                        Document Assistant
                    </h1>
                    <p className="text-slate-400 text-lg">
                        Ask questions about your uploaded documents.
                    </p>
                </div>

                <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-6 min-h-[500px] flex flex-col shadow-2xl backdrop-blur-sm">
                    <div className="flex-1 overflow-y-auto space-y-6 mb-6 pr-2 custom-scrollbar">
                        {history.length === 0 && (
                            <div className="h-full flex items-center justify-center text-slate-500 italic">
                                Start by asking a question...
                            </div>
                        )}
                        {history.map((msg, idx) => (
                            <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                                <div
                                    className={`max-w-[80%] p-4 rounded-2xl ${msg.role === "user"
                                            ? "bg-cyan-600/20 text-cyan-100 border border-cyan-500/30 rounded-tr-none"
                                            : "bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-none"
                                        }`}
                                >
                                    <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-700 flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="relative">
                        <input
                            type="text"
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleAsk()}
                            placeholder="Ask a question..."
                            className="w-full bg-slate-950 border border-slate-700 rounded-xl py-4 pl-5 pr-14 text-slate-200 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all placeholder:text-slate-600"
                            disabled={loading}
                        />
                        <button
                            onClick={handleAsk}
                            disabled={loading || !question.trim()}
                            className="absolute right-2 top-2 bottom-2 aspect-square bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:hover:bg-cyan-600 text-white rounded-lg flex items-center justify-center transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
                            </svg>
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
