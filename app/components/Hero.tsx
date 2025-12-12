import { useLanguage } from "../contexts/LanguageContext";
import Image from "next/image";

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section className="relative w-full min-h-[90vh] mt-20 bg-[#062038] px-6 pt-24 flex items-start overflow-hidden">

            {/* Unified background (no gradient) */}
            <div className="absolute inset-0 bg-[#041526] opacity-40 z-0" />

            {/* MAIN WRAPPER */}
            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

                    {/* LEFT SIDE */}
                    <div className="text-white space-y-6">

                        {/* LOGO */}
                        <div className="w-full flex justify-center lg:justify-start items-center">
                            <Image
                                src="/Logo Abs.png"
                                alt="Logo"
                                width={420}
                                height={180}
                                className="object-contain "
                            />
                        </div>

                        {/* AUTHOR LABEL */}
                        <p className="text-[#3AB4F2] text-xl font-semibold">
                            {t("heroAuthorLabel")}
                        </p>

                        {/* AUTHOR NAME */}
                        <p className="text-4xl font-bold">
                            {t("heroAuthorName")}
                        </p>

                        {/* DESCRIPTION */}
                        <p className="text-[#A5C4D7] text-base leading-relaxed max-w-md">
                            {t("heroAuthorDesc")}
                        </p>

                        {/* TOPIC LABEL */}
                        <p className="text-[#3AB4F2] text-xl font-semibold pt-6">
                            {t("heroTopicLabel")}
                        </p>

                        {/* TOPIC TITLE */}
                        <p className="text-3xl font-bold leading-snug max-w-2xl">
                            {t("heroTopicTitle")}
                        </p>
                    </div>

                    {/* RIGHT MAP */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="relative w-[900px] h-[600px]">
                            <Image
                                src="/3d-map.png"
                                alt="3D Kazakhstan Map"
                                fill
                                className="object-contain pointer-events-none select-none"
                            />
                        </div>
                    </div>
                </div>

                {/* BOTTOM TEXT */}
                <div className="text-center mt-12 space-y-4">

                    <p className="text-[#3AB4F2] text-2xl font-semibold leading-relaxed max-w-4xl mx-auto">
                        {t("heroBottomText")}
                    </p>

                    {/* Thin line */}
                    <div className="w-[80%] my-6 h-[1px] bg-[#1A4A68] mx-auto rounded-full" />
                </div>
            </div>
        </section>
    );
}
