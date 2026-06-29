import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Andi Pratama',
    game: 'Free Fire',
    rating: 5,
    text: 'Super cepat! Diamond 520 masuk dalam 2 menit. Proses order via WhatsApp sangat mudah, tidak perlu daftar dulu.',
    tag: '520 Diamonds',
    tagColor: 'text-orange-300 bg-orange-500/10 border-orange-500/20',
  },
  {
    name: 'Siti Rahma',
    game: 'Roblox',
    rating: 5,
    text: 'Anak saya suka banget Roblox dan saya selalu top up di sini. Terpercaya, respon cepat, harga terjangkau!',
    tag: '800 Robux',
    tagColor: 'text-sky-300 bg-sky-500/10 border-sky-500/20',
  },
  {
    name: 'Bima Saputra',
    game: 'Free Fire',
    rating: 5,
    text: 'Sudah lebih dari 10 kali top up di sini. Tidak pernah ada masalah. Konsisten dan selalu tepat waktu.',
    tag: '1060 Diamonds',
    tagColor: 'text-orange-300 bg-orange-500/10 border-orange-500/20',
  },
  {
    name: 'Rizky Fahrul',
    game: 'Roblox',
    rating: 5,
    text: 'Pesan 2000 Robux, terima dalam 2 menit! Pesan WhatsApp yang sudah terisi otomatis sangat memudahkan.',
    tag: '2000 Robux',
    tagColor: 'text-sky-300 bg-sky-500/10 border-sky-500/20',
  },
  {
    name: 'Clara Dewi',
    game: 'Free Fire',
    rating: 5,
    text: 'Pelayanan bagus dan admin responsif. Awalnya ragu tapi semuanya berjalan lancar. Sangat direkomendasikan!',
    tag: '310 Diamonds',
    tagColor: 'text-orange-300 bg-orange-500/10 border-orange-500/20',
  },
  {
    name: 'Yoga Permana',
    game: 'Roblox',
    rating: 5,
    text: 'Situs top-up terbaik yang pernah saya temukan. Tidak perlu login, cukup WhatsApp dan selesai. 100% legit!',
    tag: '400 Robux',
    tagColor: 'text-sky-300 bg-sky-500/10 border-sky-500/20',
  },
  {
    name: 'Dina Kusuma',
    game: 'Free Fire',
    rating: 5,
    text: 'Harga murah dibanding tempat lain. Proses cepat dan aman. Pasti balik lagi buat top up berikutnya.',
    tag: '350 Diamonds',
    tagColor: 'text-orange-300 bg-orange-500/10 border-orange-500/20',
  },
  {
    name: 'Fajar Nugroho',
    game: 'Roblox',
    rating: 5,
    text: 'Transaksi pertama lancar banget. Admin ramah dan membantu. Robux langsung masuk setelah transfer!',
    tag: '1700 Robux',
    tagColor: 'text-sky-300 bg-sky-500/10 border-sky-500/20',
  },
];

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="flex-shrink-0 w-80 bg-white/3 border border-white/8 rounded-2xl p-6 mx-3 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          {[...Array(t.rating)].map((_, j) => (
            <Star key={j} size={13} className="text-yellow-400 fill-yellow-400" />
          ))}
        </div>
        <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${t.tagColor}`}>
          {t.tag}
        </span>
      </div>
      <p className="text-sm text-slate-300 leading-relaxed flex-1">"{t.text}"</p>
      <div className="flex items-center gap-3 pt-3 border-t border-white/8">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-400/30 to-blue-600/30 border border-sky-400/20 flex items-center justify-center text-sm font-bold text-sky-300">
          {t.name[0]}
        </div>
        <div>
          <div className="text-sm font-semibold text-white">{t.name}</div>
          <div className="text-xs text-slate-500">{t.game} Player</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-950/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <span className="text-xs font-bold text-sky-400 uppercase tracking-[0.2em] mb-3 block">
          Ulasan Pelanggan
        </span>
        <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
          Apa Kata <span className="text-gradient">Customer Kami</span>
        </h2>
        <p className="text-slate-400 text-base max-w-md mx-auto">
          Bergabunglah dengan ribuan gamer yang telah mempercayai Zeks Shop.
        </p>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#0a0e1a] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#0a0e1a] to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <div className="marquee-track">
            {doubled.map((t, i) => (
              <TestimonialCard key={i} t={t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
