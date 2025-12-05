"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "../contexts/LanguageContext";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import KazakhstanMap from "../components/map";
import {
    Database,
    Users,
    BarChart3,
    Cloud,
    MessageSquare,
    Smartphone,
    Target,
    Lightbulb,
    FileText,
    Layers,
    Zap,
} from "lucide-react";

export default function AboutPage() {
    const { t } = useLanguage();

    const goals = [
        {
            icon: Target,
            titleKey: "aboutGoal1Title",
            descKey: "aboutGoal1Desc",
        },
        {
            icon: Lightbulb,
            titleKey: "aboutGoal2Title",
            descKey: "aboutGoal2Desc",
        },
    ];

    const tasks = [
        { number: 1, textKey: "scientificTask1" },
        { number: 2, textKey: "scientificTask2" },
        { number: 3, textKey: "scientificTask3" },
        { number: 4, textKey: "scientificTask4" },
        { number: 5, textKey: "scientificTask5" },
    ];

    const technologies = [
        { icon: Database, nameKey: "techMachineLearning" },
        { icon: BarChart3, nameKey: "techBigData" },
        { icon: Layers, nameKey: "techGIS" },
        { icon: Cloud, nameKey: "techCloudComputing" },
        { icon: MessageSquare, nameKey: "techAIChatbot" },
        { icon: Smartphone, nameKey: "techMobileApps" },
    ];

    const teamMembers = [
        {
            name: t("teamMember1Name"),
            title: t("teamMember1Title"),
            org: t("teamMember1Org"),
            imageUrl:
                "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/team1.jpg",
        },
        {
            name: t("teamMember2Name"),
            title: t("teamMember2Title"),
            org: t("teamMember2Org"),
            imageUrl:
                "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/team2.jpg",
        },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-[#0a1628]">
            <header className="sticky top-0 z-50">
                <Navbar />
            </header>

            <main className="grow">
                {/* Hero Section with Map Background */}
                <section className="relative min-h-[60vh] w-full overflow-hidden flex items-center justify-center">
                    {/* Background with Kazakhstan Map */}
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute inset-0 flex items-center justify-center scale-150 blur-sm">
                            <KazakhstanMap />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-transparent to-[#0a1628]" />
                    </div>

                    {/* Content */}
                    <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center space-y-8 py-20">
                        <h1
                            className="text-5xl md:text-7xl font-black"
                            style={{
                                background:
                                    "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                textShadow: "0 0 40px rgba(0,255,255,0.5)",
                            }}
                        >
                            {t("aboutProject")}
                        </h1>
                        <p className="text-cyan-100/90 text-xl md:text-2xl max-w-4xl mx-auto leading-relaxed">
                            {t("aboutPageHeroDesc")}
                        </p>
                    </div>
                </section>
                <section className="relative w-full py-20 bg-[#0a1628]">
                    <div className="grid md:grid-cols-2 gap-12 p-12 items-center mb-20">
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
                </section>

                {/* Project Goals Section */}
                <section className="relative w-full py-20 bg-[#0a1628]">
                    <div className="max-w-7xl mx-auto px-5 sm:px-8">
                        <h2
                            className="text-4xl md:text-5xl font-bold text-center mb-16"
                            style={{
                                background:
                                    "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            {t("projectGoalsTitle")}
                        </h2>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {goals.map((goal, index) => {
                                const Icon = goal.icon;
                                return (
                                    <div
                                        key={index}
                                        className="bg-[#0d1f3a] border-2 border-cyan-900/30 rounded-xl p-8 hover:border-cyan-500/50 transition-all duration-300"
                                    >
                                        <div className="flex items-start gap-6">
                                            <div className="p-4 bg-cyan-500/10 rounded-lg">
                                                <Icon className="w-10 h-10 text-cyan-400" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-2xl font-bold text-white mb-4">
                                                    {t(goal.titleKey)}
                                                </h3>
                                                <p className="text-cyan-100/70 leading-relaxed">
                                                    {t(goal.descKey)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Scientific Tasks Section */}
                <section className="relative w-full py-20 bg-[#0a1628]">
                    <div className="max-w-7xl mx-auto px-5 sm:px-8">
                        <h2
                            className="text-4xl md:text-5xl font-bold text-center mb-16"
                            style={{
                                background:
                                    "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            {t("scientificTasksTitle")}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                            {tasks.map((task) => (
                                <div
                                    key={task.number}
                                    className="group bg-[#0d1f3a] border border-cyan-900/30 rounded-lg p-6 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
                                >
                                    <div className="text-center space-y-4">
                                        <div className="inline-flex items-center justify-center w-12 h-12 bg-cyan-500/20 rounded-full text-cyan-400 font-bold text-xl group-hover:bg-cyan-500/30 transition-colors">
                                            {task.number}
                                        </div>
                                        <p className="text-cyan-100/80 text-sm leading-relaxed">
                                            {t(task.textKey)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Methods & Technologies Section */}
                <section className="relative w-full py-20 bg-[#0a1628]">
                    <div className="max-w-7xl mx-auto px-5 sm:px-8">
                        <h2
                            className="text-4xl md:text-5xl font-bold text-center mb-16"
                            style={{
                                background:
                                    "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            {t("methodsTechnologiesTitle")}
                        </h2>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {technologies.map((tech, index) => {
                                const Icon = tech.icon;
                                return (
                                    <div
                                        key={index}
                                        className="group bg-[#0d1f3a] border border-cyan-900/30 rounded-xl p-8 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20"
                                    >
                                        <div className="flex flex-col items-center text-center space-y-4">
                                            <div className="p-4 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                                                <Icon className="w-12 h-12 text-cyan-400" />
                                            </div>
                                            <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                                                {t(tech.nameKey)}
                                            </h3>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* Team Members Section */}
                <section className="relative w-full py-20 bg-[#0a1628]">
                    <div className="max-w-7xl mx-auto px-5 sm:px-8">
                        <h2
                            className="text-4xl md:text-5xl font-bold text-center mb-16"
                            style={{
                                background:
                                    "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                            }}
                        >
                            {t("teamMembersTitle")}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            {teamMembers.map((member, index) => (
                                <div
                                    key={index}
                                    className="group bg-[#0d1f3a] border border-cyan-900/30 rounded-xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20"
                                >
                                    <div className="flex items-center gap-6 p-6">
                                        {/* Photo */}
                                        <div className="relative w-32 h-32 flex-shrink-0">
                                            <Image
                                                src={member.imageUrl}
                                                alt={member.name}
                                                fill
                                                className="object-cover rounded-lg"
                                            />
                                        </div>

                                        {/* Info */}
                                        <div className="flex-1 space-y-2">
                                            <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                                {member.name}
                                            </h3>
                                            <p className="text-cyan-100/80 text-sm">
                                                {member.title}
                                            </p>
                                            <p className="text-cyan-100/60 text-xs">
                                                {member.org}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
