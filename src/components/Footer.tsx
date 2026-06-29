import { MessageCircle, Zap, Shield, Clock, Star, ArrowRight } from 'lucide-react';

interface FooterProps {
  onOrderClick: () => void;
}

const paymentMethods = [
  'Whatsapp'
];

export default function Footer({ onOrderClick }: FooterProps) {
  return (
    <>
      {/* CTA Banner */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-[#0a0e1a] to-[#060a13]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sky-500/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/25 rounded-full px-4 py-1.5 mb-8">
            <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
            <span className="text-xs font-semibold text-sky-300 uppercase tracking-wider">Siap Top Up?</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            Mulai Top Up <span className="text-gradient">Sekarang</span>
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
            Bergabung dengan 10.000+ gamer yang sudah top up lewat Zeks Shop setiap bulan.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <button
              onClick={onOrderClick}
              className="btn-primary flex items-center justify-center gap-2 text-base px-8 py-4 rounded-xl"
            >
              <span className="flex items-center gap-2">
                <Zap size={18} fill="white" /> Top Up Sekarang
              </span>
            </button>
            <a
              href="https://wa.me/62881025835284"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/8 px-8 py-4 rounded-xl border border-white/10 hover:border-green-500/30 transition-all duration-300"
            >
              <MessageCircle size={18} className="text-green-400" />
              Chat WhatsApp
            </a>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
              { icon: <Zap size={16} className="text-sky-400" />, v: '< 5 Menit', l: 'Proses' },
              { icon: <Shield size={16} className="text-blue-400" />, v: '100%', l: 'Aman & Legal' },
              { icon: <Clock size={16} className="text-sky-300" />, v: '24/7', l: 'Online' },
              { icon: <Star size={16} className="text-yellow-400" fill="currentColor" />, v: '10.000+', l: 'Pelanggan' },
            ].map((s) => (
              <div key={s.l} className="bg-white/4 border border-white/8 rounded-xl py-3 px-2 text-center">
                <div className="flex justify-center mb-1">{s.icon}</div>
                <div className="text-base font-bold text-white">{s.v}</div>
                <div className="text-xs text-slate-500">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#060a13] border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-10 h-10 mr-3">
  <img
    src="/logo.png"
    alt="Zeks Shop"
    className="w-full h-full object-contain"
  />
</div>
                <span className="text-xl font-black text-white tracking-tight">
                  Zeks<span className="text-gradient">Shop</span>
                </span>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed mb-5 max-w-xs">
                Platform top-up game terpercaya untuk Free Fire Diamonds & Roblox Robux. Cepat, aman, dan harga bersaing.
              </p>
              {/* Payment icons */}
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Metode Pembayaran</p>
                <div className="flex flex-wrap gap-2">
                  {paymentMethods.map((p) => (
                    <span key={p} className="text-[11px] font-bold text-slate-400 bg-white/5 border border-white/8 px-2.5 py-1 rounded-lg">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Game links */}
            <div>
              <p className="text-sm font-bold text-white mb-4">Games</p>
              <div className="flex flex-col gap-2.5">
                {['Free Fire Diamonds', 'Roblox Robux'].map((g) => (
                  <button
                    key={g}
                    onClick={onOrderClick}
                    className="text-sm text-slate-500 hover:text-sky-400 text-left transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Support */}
            <div>
              <p className="text-sm font-bold text-white mb-4">Support</p>
              <div className="flex flex-col gap-2.5">
                {[
                  { label: 'WhatsApp', href: 'https://wa.me/62881025835284' },
                  { label: 'FAQ', href: '#faq' },
                ].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-sm text-slate-500 hover:text-sky-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-600">
              &copy; {new Date().getFullYear()} Zeks Shop. Layanan top-up terpercaya untuk Free Fire &amp; Roblox.
            </p>
            <div className="flex gap-5">
              {['Privacy', 'Terms', 'Contact'].map((item) => (
                <span key={item} className="text-xs text-slate-600 hover:text-slate-400 cursor-pointer transition-colors">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
