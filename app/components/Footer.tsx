import { Instagram, Youtube, Mail, MessageCircle, Send } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#0a0a1f] border-t border-white/5 py-20 overflow-hidden">
      {/* Soft cyan glow at the top – exactly like in your preview */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-500/20 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">

          {/* Left Side: Logo + Description */}
          <div className="flex items-start gap-8">
            {/* Logo – Two placeholder images side by side */}
            <div className="flex items-center -space-x-4">
              {/* Triangle "A" part */}
              <img
                src="/logo.png"
                alt="Absenov Logo"
                className="w-24 h-24 object-contain z-10"
              />
              {/* Main text logo */}
              <img
                src="/logo2.png"
                alt="ABSENOV PhD Project"
                className="h-20 object-contain"
              />
            </div>

            {/* Text content */}
            <div className="max-w-lg text-white/90">
              <p className="text-sm leading-relaxed">
                Бакберген Абсенов
                <br />
                Докторант Академии государственного управления при Президенте Республики Казахстан
              </p>

              <p className="mt-8 text-cyan-400 font-medium text-sm">
                Тема докторского проекта:
              </p>
              <p className="mt-2 text-sm leading-relaxed">
                Совершенствование инструментов управления водными ресурсами в условиях цифровизации.
              </p>
            </div>
          </div>

          {/* Right Side: Social Icons + Copyright */}
          <div className="flex flex-col items-end gap-10">
            {/* Social Icons – exactly the same colors and order as your image */}
            <div className="flex items-center gap-5">
              {/* WhatsApp – Green */}
              <a
                href="https://wa.me/7"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center hover:scale-110 transition"
              >
                <MessageCircle className="w-8 h-8 text-white" />
              </a>

              {/* YouTube – Red */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-[#FF0000] rounded-full flex items-center justify-center hover:scale-110 transition"
              >
                <Youtube className="w-8 h-8 text-white" />
              </a>

              {/* Mail – Gradient (pink/orange) */}
              <a
                href="mailto:info@absenov.kz"
                className="w-14 h-14 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center hover:scale-110 transition"
              >
                <Mail className="w-7 h-7 text-white" />
              </a>

              {/* Instagram – Original gradient */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-full flex items-center justify-center hover:scale-110 transition"
              >
                <Instagram className="w-7 h-7 text-white" />
              </a>
              <a href="https://t.me/baqber" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-gradient-to-br from-blue-600 via-blue-500 to-blue-400 rounded-full flex items-center justify-center hover:scale-110 transition">
                <Send className="w-7 h-7 text-white" />
              </a>
            </div>

            {/* Copyright */}
            <div className="text-right">
              <p className="text-white/60 text-sm leading-tight">
                Absenov Project 2025
                <br />
                Все права защищены
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}