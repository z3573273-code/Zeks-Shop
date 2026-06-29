import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Berapa lama proses top-up setelah pembayaran?',
    a: 'Sebagian besar pesanan diproses dan dikirim dalam 5 menit setelah konfirmasi pembayaran. Saat jam sibuk mungkin butuh hingga 15 menit.',
  },
  {
    q: 'Apakah saya perlu membuat akun?',
    a: 'Tidak perlu akun! Cukup pilih game, masukkan Player ID kamu, pilih paket, dan kirim pesan WhatsApp yang sudah terisi otomatis. Semudah itu.',
  },
  {
    q: 'Apakah layanan ini aman dan legal?',
    a: 'Ya, kami adalah reseller resmi. Kami hanya menggunakan metode top-up resmi dan telah melayani ribuan pelanggan tanpa masalah.',
  },
  {
    q: 'Metode pembayaran apa yang diterima?',
    a: 'untuk saat ini menggunakan via whatsapp.',
  },
  {
    q: 'Bagaimana jika saya salah memasukkan Player ID?',
    a: 'Selalu periksa kembali Player ID sebelum mengirim pesanan. Setelah top-up diproses, kami tidak dapat membatalkannya. Hubungi admin via WhatsApp jika ada kesalahan sebelum diproses.',
  },
  {
    q: 'Berapa jam operasional layanan?',
    a: 'Layanan kami tersedia 24/7. Pesanan WhatsApp dipantau sepanjang waktu, meski waktu respons mungkin sedikit lebih lama di tengah malam (12 AM–6 AM).',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`rounded-2xl border transition-all duration-300 bg-white/3 ${open ? 'border-sky-500/30' : 'border-white/8 hover:border-white/14'}`}>
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        onClick={() => setOpen(!open)}
      >
        <span className={`font-semibold text-sm sm:text-base transition-colors duration-200 ${open ? 'text-sky-400' : 'text-white'}`}>
          {q}
        </span>
        <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${open ? 'bg-sky-500/20 text-sky-400 rotate-180' : 'bg-white/5 text-slate-400'}`}>
          <ChevronDown size={16} />
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <p className="px-6 pb-5 text-sm text-slate-400 leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#080c17]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" />

      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-sky-400 uppercase tracking-[0.2em] mb-3 block">
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
            Pertanyaan <span className="text-gradient">Umum</span>
          </h2>
          <p className="text-slate-400 text-base">
            Semua yang perlu kamu tahu tentang Zeks Shop.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
