import { useLanguage } from "../contexts/LanguageContext";
import { Paintbrush, Slash, Instagram, Youtube, Send } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <section className="relative border-t border-white/10 pt-14 pb-8 bg-transparent">
      {/* Soft top glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute left-1/2 -translate-x-1/2 -top-10 w-[80vw] max-w-4xl h-40 bg-violet-500/20 blur-[90px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <Paintbrush className="w-6 h-6 text-white" />
              <span className="text-xl font-semibold tracking-tight">Arpenov</span>
            </div>

            <p className="mt-4 text-sm text-white/70">
              {t("footerText")}
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-lg font-semibold">{t("footerTemplatePages")}</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a href="#" className="text-white/70 hover:text-white">{t("homeLink")}</a></li>
              <li><a href="#About" className="text-white/70 hover:text-white">{t("aboutLink")}</a></li>
              <li><a href="#Map" className="text-white/70 hover:text-white">{t("mapLink")}</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-semibold">{t("footerSocial")}</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="inline-flex items-center gap-2 text-white/70 hover:text-white">
                  <Send className="w-4 h-4" /> Telegram
                </a>
              </li>
              <li>
                <a href="#" className="inline-flex items-center gap-2 text-white/70 hover:text-white">
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
              </li>
              <li>
                <a href="#" className="inline-flex items-center gap-2 text-white/70 hover:text-white">
                  <Youtube className="w-4 h-4" /> YouTube
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-sm gap-4">
          <p className="text-white/60">
            {new Date().getFullYear()} © {t("footerText")}
          </p>

          <div className="flex items-center gap-6">
            <a href="#" className="text-white/60 hover:text-white">{t("footerTerms")}</a>
            <span className="hidden sm:block w-px h-4 bg-white/10" />
            <a href="#" className="text-white/60 hover:text-white">{t("footerPrivacy")}</a>
          </div>
        </div>

      </div>
    </section>
  );
}
