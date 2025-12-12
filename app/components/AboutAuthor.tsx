"use client";

import { useLanguage } from "../contexts/LanguageContext";
import Image from "next/image";

export default function AboutAuthor() {
    const { t } = useLanguage();

    return (
        <section className="relative w-full min-h-[90vh] bg-[#062038] px-6 pt-24 overflow-hidden">

            {/* BACKGROUND */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/backgre.png"
                    alt="Background visuals"
                    fill
                    className="object-cover opacity-50"
                />
            </div>

            {/* Unified overlay to match Hero */}
            <div className="absolute inset-0 bg-[#041526] opacity-40 z-0" />

            {/* MAIN WIDTH (CENTERED) */}
            <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col lg:flex-row gap-10">

                {/* LEFT TEXT */}
                <div className="flex-1 text-white text-xl leading-relaxed space-y-6">
                    <p>{t('iAm')} {t('authorName')}, {t('authorRole')}</p>

                    <p>{t('authorGratitude')}</p>

                    <p>{t('authorResearch')}</p>

                    <p>{t('platformOffer')}</p>

                    <ul className="list-disc list-inside space-y-2 text-[1.1rem]">
                        <li>{t('platformItem1')}</li>
                        <li>{t('platformItem2')}</li>
                        <li>{t('platformItem3')}</li>
                    </ul>

                    <p>{t('futureVision')}</p>
                </div>

                {/* RIGHT IMAGE */}
                <div className="flex justify-end items-start flex-1">
                    <Image
                        src="/author.png"
                        alt="Author Photo"
                        width={600}
                        height={600}
                        className="object-contain drop-shadow-[0_0_20px_rgba(0,180,255,0.5)]"
                    />
                </div>
            </div>
        </section>
    );
}
