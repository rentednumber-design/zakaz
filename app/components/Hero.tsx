"use client";

import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative mt-10 w-full min-h-[90vh] bg-[#071a24] px-6 pt-20 flex items-start overflow-hidden">

            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#071a24] via-[#071a24]/95 to-[#071a24]/98 z-0" />

            {/* MAIN WRAPPER */}
            <div className="relative z-10 w-full max-w-[1500px] mx-auto flex flex-col">

                {/* TOP ROW */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

                    {/* LEFT SIDE */}
                    <div className="text-white space-y-6">

                        {/* LOGOS */}
                        <div className="w-full -space-x-20 flex justify-center lg:justify-start items-center gap-3">
                            <Image src="/logo.png" alt="Logo" width={100} height={100} className="mb-10" />
                            <Image src="/logo2.png" alt="Logo 2" width={500} height={200} />
                        </div>

                        <p className="text-[#4CC7F2] text-xl font-semibold">
                            Автор проекта:
                        </p>

                        <p className="text-4xl font-bold">
                            Бакберген АБСЕНОВ
                        </p>

                        <p className="text-base text-gray-200 leading-relaxed max-w-md">
                            Докторант Академии государственного управления при Президенте Республики Казахстан
                        </p>

                        <p className="text-[#4CC7F2] text-xl font-semibold pt-6">
                            Тема докторского проекта:
                        </p>

                        <p className="text-3xl font-bold leading-snug max-w-2xl">
                            Совершенствование инструментов управления водными ресурсами
                            в условиях цифровизации
                        </p>
                    </div>

                    {/* RIGHT SIDE MAP */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="relative w-[900px] h-[600px]">
                            <Image
                                src="/3d-map.png"
                                alt="3D Kazakhstan Map"
                                fill
                                className="object-contain mix-blend-normal"
                                style={{ backgroundColor: 'transparent' }}
                            />
                        </div>
                    </div>
                </div>

                {/* BOTTOM TEXT WITH LINE */}
                <div className="text-center mt-12 space-y-4">
                    {/* Decorative line */}

                    <p className="text-[#36B9DA] text-2xl font-semibold leading-relaxed max-w-5xl mx-auto">
                        Научно-технологический проект по оптимизации использования воды через<br />
                        аналитические данные, ИИ-модели и цифровые решения
                    </p>
                    <div className="w-[80%] my-6 h-[1px] bg-[#4CC7F2] mx-auto rounded-full"></div>

                </div>
            </div>
        </section>
    );
}