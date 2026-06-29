import { ArrowRight } from 'lucide-react';

interface GameCardsProps {
  onSelectGame: (game: 'freefire' | 'roblox') => void;
}

const games = [
  {
    id: 'freefire' as const,
    name: 'Free Fire',
    currency: 'Diamonds',
    description: 'Top up Diamond Free Fire secara instan. Pilih dari berbagai paket dan dominasi medan perang.',
    accent: 'from-orange-500/20 to-amber-600/10',
    border: 'border-orange-500/20 hover:border-orange-400/50',
    glow: 'hover:shadow-orange-500/15',
    badge: 'bg-orange-500/15 text-orange-300 border-orange-500/25',
    btn: 'from-orange-500 to-red-500',
    tag: 'Paling Populer',
    packages: ['70 Diamonds', '350 Diamonds', '520 Diamonds', '1060 Diamonds'],
    image: 'https://dl.dir.freefiremobile.com/common/web_event/official2.ff.garena.all/202210/1e84951ea4e43a94485c30851c151ad2.jpg',
  },
  {
    id: 'roblox' as const,
    name: 'Roblox',
    currency: 'Robux',
    description: 'Dapatkan Robux Roblox dengan cepat dan aman. Buka item premium dan tingkatkan dunia virtualmu.',
    accent: 'from-sky-500/20 to-blue-600/10',
    border: 'border-sky-500/20 hover:border-sky-400/50',
    glow: 'hover:shadow-sky-500/15',
    badge: 'bg-sky-500/15 text-sky-300 border-sky-500/25',
    btn: 'from-sky-500 to-blue-600',
    tag: 'Favorit',
    packages: ['80 Robux', '400 Robux', '800 Robux', '2000 Robux'],
    image: 'https://images5.alphacoders.com/121/thumb-1920-1217521.jpg?auto=compress&cs=tinysrgb&w=800',
  },
];

const features = [
  { label: 'Proses Instan', desc: 'Masuk dalam hitungan menit' },
  { label: '100% Aman', desc: 'Metode legal & terenkripsi' },
  { label: 'Harga Terbaik', desc: 'Paling kompetitif' },
  { label: 'Support 24/7', desc: 'Siap membantu kapanpun' },
];

export default function GameCards({ onSelectGame }: GameCardsProps) {
  return (
    <section id="games" className="relative py-24 px-4 sm:px-6 lg:px-8">
      {/* Section header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-[0.2em] mb-3 block">
            Supported Games
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            Pilih <span className="text-gradient">Game</span> Kamu
          </h2>
          <p className="text-slate-400 text-base max-w-md mx-auto">
            Pilih game yang ingin kamu top up dan dapatkan currency dalam hitungan menit.
          </p>
        </div>

        {/* Why choose us — compact feature row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-14">
          {features.map((f) => (
            <div key={f.label} className="bg-white/3 border border-white/8 rounded-xl p-4 text-center">
              <div className="text-sm font-bold text-white mb-0.5">{f.label}</div>
              <div className="text-xs text-slate-500">{f.desc}</div>
            </div>
          ))}
        </div>

        {/* Game cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {games.map((game) => (
            <div
              key={game.id}
              className={`relative rounded-2xl overflow-hidden border cursor-pointer group card-hover bg-white/3 ${game.border} hover:shadow-2xl ${game.glow} transition-all duration-300`}
              onClick={() => onSelectGame(game.id)}
            >
              {/* Accent gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${game.accent} pointer-events-none`} />

              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={game.image}
                  alt={game.name}
                  className="w-full h-full object-cover opacity-35 group-hover:opacity-45 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0e1a]" />

                {/* Badge */}
                <div className={`absolute top-4 right-4 text-[11px] font-bold px-3 py-1 rounded-full border backdrop-blur-sm ${game.badge}`}>
                  {game.tag}
                </div>
              </div>

              {/* Content */}
              <div className="relative p-6">
                <h3 className="text-2xl font-black text-white mb-1">{game.name}</h3>
                <p className="text-sm text-slate-400 mb-4 leading-relaxed">{game.description}</p>

                {/* Packages */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {game.packages.map((pkg) => (
                    <span
                      key={pkg}
                      className="text-xs font-medium bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-slate-300"
                    >
                      {pkg}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <button
                  className={`w-full bg-gradient-to-r ${game.btn} text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 hover:shadow-lg transition-all duration-300 text-sm`}
                >
                  Top Up {game.name} <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
