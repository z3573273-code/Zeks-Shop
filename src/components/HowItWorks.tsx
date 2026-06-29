import { MousePointerClick, UserCheck, Wallet, PackageCheck } from 'lucide-react';

const steps = [
  {
    icon: <MousePointerClick size={26} />,
    number: '01',
    title: 'Pilih Paket',
    description: 'Pilih nominal Diamonds atau Robux yang kamu inginkan dari daftar paket yang tersedia.',
    color: 'text-sky-400',
    bg: 'bg-sky-400/10',
    border: 'border-sky-400/20',
    line: 'from-sky-400/40',
  },
  {
    icon: <UserCheck size={26} />,
    number: '02',
    title: 'Masukkan Data',
    description: 'Masukkan Player ID atau Username game kamu dengan benar agar top-up tepat sasaran.',
    color: 'text-blue-400',
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
    line: 'from-blue-400/40',
  },
  {
    icon: <Wallet size={26} />,
    number: '03',
    title: 'Pembayaran',
    description: 'Order via WhatsApp dan selesaikan pembayaran. Kami mendukung berbagai metode bayar.',
    color: 'text-sky-300',
    bg: 'bg-sky-300/10',
    border: 'border-sky-300/20',
    line: 'from-sky-300/40',
  },
  {
    icon: <PackageCheck size={26} />,
    number: '04',
    title: 'Terima Top Up',
    description: 'Setelah pembayaran dikonfirmasi, Diamonds atau Robux langsung masuk dalam 5 menit.',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
    border: 'border-green-400/20',
    line: 'from-green-400/40',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#080c17]">
      {/* Top edge fade */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-[0.2em] mb-3 block">
            Cara Pemesanan
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            Hanya <span className="text-gradient">3 Langkah</span> Mudah!
          </h2>
          <p className="text-slate-400 text-base max-w-md mx-auto">
            Proses top-up yang simpel dan cepat — tanpa perlu daftar akun.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {/* Connector */}
              {i < steps.length - 1 && (
                <div className={`hidden lg:block absolute top-8 left-[calc(100%-12px)] w-[calc(100%+24px-64px)] h-[2px] bg-gradient-to-r ${step.line} to-transparent z-10`} />
              )}

              <div className="bg-white/3 border border-white/8 rounded-2xl p-6 hover:border-sky-500/25 hover:bg-white/4 transition-all duration-300 relative h-full">
                {/* Number */}
                <div className="text-6xl font-black text-white/4 absolute top-3 right-4 leading-none select-none">
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 ${step.bg} ${step.border} border rounded-2xl flex items-center justify-center ${step.color} mb-5`}>
                  {step.icon}
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
