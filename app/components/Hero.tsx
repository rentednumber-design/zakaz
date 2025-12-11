import { useLanguage } from "../contexts/LanguageContext";
import Image from "next/image";

export default function Hero() {
    const { t } = useLanguage();

    return (
        <section className="relative w-full min-h-[90vh] bg-[#071a24] px-6 pt-24 flex items-start overflow-hidden">

            {/* DELETE gradient because it makes weird light edges */}
            <div className="absolute inset-0 bg-[#071a24] z-0" />

            {/* MAIN WRAPPER — unified width */}
            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

                    {/* LEFT */}
                    <div className="text-white space-y-6">

                        <div className="w-full -space-x-20 flex justify-center lg:justify-start items-center gap-3">
                            <Image src="/Logo Abs.png" alt="Logo 2" width={500} height={200} />
                        </div>

                        <p className="text-[#4CC7F2] text-xl font-semibold">
                            {t('heroAuthorLabel')}
                        </p>

                        <p className="text-4xl font-bold">
                            {t('heroAuthorName')}
                        </p>

                        <p className="text-base text-gray-200 leading-relaxed max-w-md">
                            {t('heroAuthorDesc')}
                        </p>

                        <p className="text-[#4CC7F2] text-xl font-semibold pt-6">
                            {t('heroTopicLabel')}
                        </p>

                        <p className="text-3xl font-bold leading-snug max-w-2xl">
                            {t('heroTopicTitle')}
                        </p>
                    </div>

                    {/* RIGHT MAP */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="relative w-[900px] h-[600px]">
                            <Image
                                src="/3d-map.png"
                                alt="3D Kazakhstan Map"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>

                {/* BOTTOM TEXT */}
                <div className="text-center mt-12 space-y-4">

                    <p className="text-[#36B9DA] text-2xl font-semibold leading-relaxed max-w-4xl mx-auto">
                        {t('heroBottomText')}
                    </p>

                    <div className="w-[80%] my-6 h-[1px] bg-[#4CC7F2] mx-auto rounded-full"></div>
                </div>
            </div>
        </section>
    );
}
