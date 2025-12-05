"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import Image from "next/image";

// Placeholder icons (replace with actual SVGs or use lucide-react/icons)
import { MapPin, BarChart3, Brain, Shield, FileText, Globe, Database, Cpu } from "lucide-react";

export default function AboutKazakhstan() {
    const { t } = useLanguage();

    return (
        <>
            <section className="relative min-h-screen w-full bg-[#0a1628]  flex flex-col items-center justify-start py-16 px-4">
                {/* Animated Background Gradients */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-cyan-900/30 via-transparent to-transparent" />
                    <div
                        className="absolute inset-0 opacity-30"
                        style={{
                            backgroundImage: `
                radial-gradient(circle at 10% 20%, #00ffff33 0%, transparent 50%),
                radial-gradient(circle at 90% 30%, #00ffff22 0%, transparent 50%),
                radial-gradient(circle at 50% 80%, #00ffff1a 0%, transparent 60%)
              `,
                            animation: "float 30s ease-in-out infinite"
                        }}
                    />
                    <div className="absolute bottom-0 w-full h-96 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/90 to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto text-cyan-50">

                    {/* Header */}
                    <div className="text-center mb-16">
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400 drop-shadow-2xl">
                            О ПРОЕКТЕ
                        </h1>
                        <p className="mt-8 text-2xl md:text-4xl font-bold text-cyan-300">
                            Тема докторского проекта:
                        </p>
                        <h2 className="mt-4 text-3xl md:text-5xl font-extrabold text-white leading-tight">
                            Совершенствование инструментов управления водными ресурсами<br />
                            в условиях цифровизации
                        </h2>
                        <p className="mt-10 max-w-4xl mx-auto text-lg text-cyan-100 leading-relaxed">
                            Проект посвящен разработке цифровых инструментов для мониторинга и оптимизации использования водных ресурсов
                            Казахстана с применением аналитических данных, прогнозных моделей и технологий искусственного интеллекта.
                        </p>
                    </div>

                    {/* Problem Section */}
                    <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                        <div>
                            <Image
                                src="/cana.jpg" // Replace with actual canal image
                                alt="Канал с потерями воды"
                                width={600}
                                height={400}
                                className="rounded-xl shadow-2xl shadow-cyan-500/20"
                            />
                        </div>
                        <div>
                            <h3 className="text-4xl font-bold text-cyan-400 mb-8">ПРОБЛЕМА</h3>
                            <ul className="space-y-5 text-lg">
                                <li className="flex items-start gap-4">
                                    <span className="text-red-500 text-3xl">•</span>
                                    <span>Дефицит воды усиливается из-за изменения климата и роста потребления</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="text-red-500 text-3xl">•</span>
                                    <span>Потери воды в каналах и сетях достигают высоких значений</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="text-red-500 text-3xl">•</span>
                                    <span>Нет точных инструментов мониторинга и анализа причин потерь</span>
                                </li>
                                <li className="flex items-start gap-4">
                                    <span className="text-red-500 text-3xl">•</span>
                                    <span>Принятие решений часто происходит без актуальных данных</span>
                                </li>
                            </ul>
                            <p className="mt-10 text-xl text-cyan-200 font-semibold">
                                Требуются новые цифровые методы управления водой, основанные на данных
                            </p>
                        </div>
                    </div>

                    {/* Goals & Novelty */}
                    <div className="grid md:grid-cols-2 gap-12 mb-20">
                        <div className="bg-gradient-to-br from-cyan-900/40 to-blue-900/20 border border-cyan-700/50 rounded-2xl p-10 backdrop-blur-sm">
                            <h3 className="text-3xl font-bold text-cyan-300 mb-6">ЦЕЛЬ ПРОЕКТА</h3>
                            <p className="text-lg leading-relaxed">
                                Совершенствование инструментов управления водными ресурсами в условиях цифровизации
                                через внедрение аналитики данных, геоинформационных моделей и AI-поддержки решений.
                            </p>
                        </div>
                        <div className="bg-gradient-to-bl from-cyan-900/40 to-blue-900/20 border border-cyan-700/50 rounded-2xl p-10 backdrop-blur-sm">
                            <h3 className="text-3xl font-bold text-cyan-300 mb-6">НОВИЗНА</h3>
                            <p className="text-lg leading-relaxed">
                                Впервые разрабатывается комплекс цифровых инструментов для поддержки управленческих решений
                                в водном хозяйстве РК с использованием AI и региональной аналитики.
                            </p>
                        </div>
                    </div>

                    {/* Scientific Tasks */}
                    <div className="mb-20">
                        <h3 className="text-4xl font-bold text-center text-cyan-400 mb-12">НАУЧНЫЕ ЗАДАЧИ</h3>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                            {[
                                { icon: MapPin, text: "Анализ водопользования на территории Казахстана" },
                                { icon: Globe, text: "Создание цифровых моделей и карт распределения воды" },
                                { icon: BarChart3, text: "Интеграция разнородных данных и источников" },
                                { icon: Brain, text: "Применение AI-моделей для прогноза и управления" },
                                { icon: Cpu, text: "Разработка визуализации и инструментов для анализа" },
                            ].map((item, i) => (
                                <div key={i} className="bg-gradient-to-b from-cyan-900/30 to-transparent border border-cyan-600/50 rounded-xl p-6 text-center hover:border-cyan-400 transition-all">
                                    <item.icon className="w-12 h-12 mx-auto mb-4 text-cyan-400" />
                                    <p className="text-sm leading-tight">{item.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Methods & Technologies */}
                    <div className="mb-20">
                        <h3 className="text-4xl font-bold text-center text-cyan-400 mb-12">МЕТОДЫ И ТЕХНОЛОГИИ</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                            {[
                                { icon: Globe, label: "ГЕОДАННЫЕ (GIS)" },
                                { icon: BarChart3, label: "ПРОГНОЗНЫЕ МОДЕЛИ (ML, статистика)" },
                                { icon: MapPin, label: "ИНТЕРАКТИВНАЯ КАРТА KAZAKHSTAN WATER MAP" },
                                { icon: FileText, label: "АНАЛИТИЧЕСКИЕ ПАНЕЛИ И ВИЗУАЛИЗАЦИЯ" },
                                { icon: Brain, label: "AI-АССИСТЕНТ (NLP + база знаний)" },
                                { icon: Database, label: "DATASET EXPLORER (импорт CSV/XLSX)" },
                            ].map((tech, i) => (
                                <div key={i} className="bg-cyan-900/30 border border-cyan-700/60 rounded-2xl p-8 text-center hover:bg-cyan-800/40 transition-all group">
                                    <div className="w-20 h-20 mx-auto mb-4 bg-cyan-700/20 rounded-full flex items-center justify-center group-hover:bg-cyan-600/40 transition">
                                        <tech.icon className="w-10 h-10 text-cyan-400" />
                                    </div>
                                    <p className="font-semibold text-cyan-200">{tech.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Scientific Supervisors */}
                    <div className="mb-16">
                        <h3 className="text-4xl font-bold text-center text-cyan-400 mb-12">НАУЧНЫЕ РУКОВОДИТЕЛИ ПРОЕКТА:</h3>
                        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                            {[1, 2].map((i) => (
                                <div key={i} className="flex items-center gap-8 bg-gradient-to-r from-cyan-900/20 to-transparent rounded-2xl p-6 border border-cyan-700/30">
                                    <div className="relative">
                                        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-cyan-500 shadow-2xl shadow-cyan-500/50">
                                            <Image
                                                src="/api/placeholder/200/200"
                                                alt="Бакберген Фамилия"
                                                width={200}
                                                height={200}
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-yellow-400 rounded-full border-4 border-[#0a1628] flex items-center justify-center">
                                            <span className="text-2xl font-bold text-blue-900">KZ</span>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-2xl font-bold text-white">Бакберген ФАМИЛИЯ{i}</h4>
                                        <p className="text-cyan-300 mt-2">
                                            Докторант Академии государственного управления при Президенте Республики Казахстан
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Footer Logo */}
                    <div className="text-center py-12">
                        <div className="inline-flex items-center gap-4">
                            <div className="text-6xl font-black text-cyan-400 tracking-tighter">ABSENOV</div>
                            <div className="text-2xl font-light text-cyan-200">PhD Project</div>
                        </div>
                        <p className="mt-4 text-cyan-300">
                            Совершенствование инструментов управления водными ресурсами в условиях цифровизации.<br />
                            Тема докторской проекта: Все права защищены © 2025
                        </p>
                    </div>
                </div>
            </section>

            <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0.5deg); }
          50% { transform: translateY(-30px) rotate(-0.5deg); }
        }
      `}</style>
        </>
    );
}