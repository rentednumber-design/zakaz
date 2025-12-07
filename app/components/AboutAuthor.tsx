"use client";

import { useLanguage } from "../contexts/LanguageContext";
import Image from "next/image";

export default function AboutAuthor() {
    const { t } = useLanguage();

    return (
        <section className="relative w-full h-[90vh] bg-[#0a1628] px-6 pt-20 overflow-hidden flex items-start">
            <div className="absolute inset-0 pointer-events-none" />
            {/* Visual gradient/wave background */}
            <div className="absolute inset-0 pointer-events-none ">
                <Image
                    src="/image.png" // your blue-wave visual background
                    alt="Background visuals"
                    fill
                    className="object-cover mix-blend-overlay opacity-100"

                />
            </div>

            {/* Content */}
            <div className="relative flex flex-row w-full z-10">
                <div className="w-2/3 pr-10">
                    <div className=" pr-10 text-white text-2xl space-y-4">
                        <p>{t('iAm')} {t('authorName')}, {t('authorRole')}</p>

                        <p>{t('authorGratitude')}</p>

                        <p>{t('authorResearch')}</p>

                        <p>{t('platformOffer')}</p>

                        <ul className="list-disc list-inside space-y-2">
                            <li>{t('platformItem1')}</li>
                            <li>{t('platformItem2')}</li>
                            <li>{t('platformItem3')}</li>
                        </ul>

                        <p>{t('futureVision')}</p>
                    </div>

                </div>

                {/* Author Photo */}
                <div className="w-1/3 flex justify-end items-start">
                    <Image
                        src="/author.png" // your transparent PNG, no white background
                        alt="Author Photo"
                        width={500}
                        height={500}
                        className="object-contain drop-shadow-[0_0_20px_rgba(0,180,255,0.5)]"
                    />
                </div>
            </div>

        </section>
    );
}
