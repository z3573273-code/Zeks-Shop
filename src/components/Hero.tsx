import { ArrowRight, Shield, Zap, Clock, Star } from 'lucide-react';

interface HeroProps {
  onOrderClick: () => void;
}

const slides = [
  {
    title: 'TOP UP GAME DENGAN MUDAH DAN CEPAT',
    subtitle: 'Dapatkan Diamond Free Fire & Robux Roblox secara instan. Proses otomatis, 100% aman, harga terbaik.',
    image: 'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    title: 'PROMO HEBAT UNTUK SETIAP PEMAIN',
    subtitle: 'Rasakan keseruan bermain tanpa batas dengan promo terbaik! Dapatkan harga top up termurah dan bonus menarik.',
    image: 'https://images.pexels.com/photos/7862657/pexels-photo-7862657.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    title: 'TRANSAKSI CEPAT, AMAN, DAN TERPERCAYA',
    subtitle: 'Sistem otomatis kami menjamin transaksi cepat hanya dalam hitungan detik. Dipercaya ribuan gamer Indonesia.',
    image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
];

const stats = [
  { icon: <Zap size={18} className="text-sky-400" />, value: '< 5 Menit', label: 'Proses Instan' },
  { icon: <Shield size={18} className="text-blue-400" />, value: '100%', label: 'Aman & Legal' },
  { icon: <Clock size={18} className="text-sky-300" />, value: '24/7', label: 'Support' },
  { icon: <Star size={18} className="text-blue-300" fill="currentColor" />, value: '10.000+', label: 'Pelanggan Puas' },
];

export default function Hero({ onOrderClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex flex-col pt-16 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={slides[0].image}
          alt="Hero"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e1a]/60 via-[#0a0e1a]/50 to-[#0a0e1a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e1a]/80 via-transparent to-[#0a0e1a]/80" />
      </div>

      {/* Blue glow orbs */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-500/25 rounded-full px-4 py-1.5 mb-8">
              <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
              <span className="text-xs font-semibold text-sky-300 uppercase tracking-wider">Fast & Secure Top-Up Service</span>
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6">
              <span className="text-white">TOP UP GAME</span>
              <br />
              <span className="text-gradient">INSTAN & MURAH</span>
            </h1>

            <p className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed">
              Platform top-up terpercaya untuk Free Fire Diamonds & Roblox Robux. Proses otomatis, harga bersaing, tanpa ribet.
            </p>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <button
                onClick={onOrderClick}
                className="btn-primary flex items-center justify-center gap-2 text-base px-8 py-4 rounded-xl"
              >
                <span className="flex items-center gap-2">
                  Top Up Sekarang <ArrowRight size={18} />
                </span>
              </button>
              <a
                href="#games"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-300 hover:text-white bg-white/5 hover:bg-white/8 px-8 py-4 rounded-xl border border-white/10 hover:border-sky-500/30 transition-all duration-300"
              >
                Lihat Game
              </a>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-white/4 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/8 text-center">
                  <div className="flex justify-center mb-1">{s.icon}</div>
                  <div className="text-lg font-bold text-white">{s.value}</div>
                  <div className="text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0a0e1a] to-transparent pointer-events-none" />
    </section>
  );
}
