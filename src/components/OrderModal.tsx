import { useState, useEffect } from 'react';
import { X, MessageCircle, ChevronLeft, User, Package, CheckCircle, AlertCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '62881025835284';

const gameData = {
  freefire: {
    name: 'Free Fire',
    currency: 'Diamonds',
    idLabel: 'Player ID',
    idPlaceholder: 'e.g. 123456789',
    idHint: 'Temukan Player ID kamu: Lobby > Profil > Salin ID',
    color: 'from-orange-500 to-red-600',
    borderActive: 'border-orange-500/60',
    textActive: 'text-orange-400',
    bgActive: 'bg-orange-500/12',
    packages: [
      { id: 'ff1', label: '70 Diamonds', price: 'Rp 10.000', gems: 70 },
      { id: 'ff2', label: '350 Diamonds', price: 'Rp 45.000', gems: 350 },
      { id: 'ff3', label: '520 Diamonds', price: 'Rp 75.000', gems: 520 },
      { id: 'ff4', label: '1060 Diamonds', price: 'Rp 145.000', gems: 1060 },
      { id: 'ff5', label: '2180 Diamonds', price: 'Rp 285.000', gems: 2180 },
      { id: 'ff6', label: '5600 Diamonds', price: 'Rp 720.000', gems: 5600 },
    ],
  },
  roblox: {
    name: 'Roblox',
    currency: 'Robux',
    idLabel: 'Username',
    idPlaceholder: 'e.g. CoolGamer123',
    idHint: 'Masukkan username Roblox kamu persis (case-sensitive)',
    color: 'from-sky-500 to-blue-600',
    borderActive: 'border-sky-500/60',
    textActive: 'text-sky-400',
    bgActive: 'bg-sky-500/12',
    packages: [
      { id: 'rb1', label: '80 Robux', price: 'Rp 12.000', gems: 80 },
      { id: 'rb2', label: '400 Robux', price: 'Rp 55.000', gems: 400 },
      { id: 'rb3', label: '800 Robux', price: 'Rp 105.000', gems: 800 },
      { id: 'rb4', label: '1700 Robux', price: 'Rp 215.000', gems: 1700 },
      { id: 'rb5', label: '2000 Robux', price: 'Rp 250.000', gems: 2000 },
      { id: 'rb6', label: '4500 Robux', price: 'Rp 545.000', gems: 4500 },
    ],
  },
};

type GameKey = keyof typeof gameData;

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialGame?: GameKey | null;
}

type Step = 'game' | 'details' | 'confirm';

export default function OrderModal({ isOpen, onClose, initialGame }: OrderModalProps) {
  const [step, setStep] = useState<Step>('game');
  const [selectedGame, setSelectedGame] = useState<GameKey | null>(initialGame || null);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [playerId, setPlayerId] = useState('');
  const [idError, setIdError] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (initialGame) {
        setSelectedGame(initialGame);
        setStep('details');
      } else {
        setStep('game');
      }
      setSelectedPackage(null);
      setPlayerId('');
      setIdError('');
    }
  }, [isOpen, initialGame]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  const game = selectedGame ? gameData[selectedGame] : null;

  const validateAndProceed = () => {
    if (!playerId.trim()) { setIdError(`Masukkan ${game?.idLabel} kamu`); return; }
    if (playerId.trim().length < 3) { setIdError(`${game?.idLabel} terlalu pendek`); return; }
    if (!selectedPackage) { setIdError('Pilih paket terlebih dahulu'); return; }
    setIdError('');
    setStep('confirm');
  };

  const selectedPkg = game?.packages.find((p) => p.id === selectedPackage);

  const buildWhatsAppMessage = () => {
    if (!game || !selectedPkg) return '';
    const msg = `Halo Zeks Shop! 👋\n\nSaya mau order top-up:\n\n🎮 *Game:* ${game.name}\n${game.idLabel === 'Username' ? '👤' : '🆔'} *${game.idLabel}:* ${playerId.trim()}\n📦 *Paket:* ${selectedPkg.label}\n💰 *Harga:* ${selectedPkg.price}\n\nMohon diproses. Terima kasih!`;
    return encodeURIComponent(msg);
  };

  const openWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage()}`, '_blank');
  };

  const stepIndex = step === 'game' ? 0 : step === 'details' ? 1 : 2;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />

      <div className="relative z-10 w-full sm:max-w-lg glass-strong rounded-t-3xl sm:rounded-3xl border border-white/10 shadow-2xl max-h-[90vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/8 flex-shrink-0">
          <div className="flex items-center gap-3">
            {step !== 'game' && (
              <button
                onClick={() => setStep(step === 'confirm' ? 'details' : 'game')}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all"
              >
                <ChevronLeft size={16} />
              </button>
            )}
            <div>
              <h2 className="text-lg font-bold text-white">
                {step === 'game' && 'Pilih Game'}
                {step === 'details' && `Top Up ${game?.name}`}
                {step === 'confirm' && 'Konfirmasi Order'}
              </h2>
              <p className="text-xs text-slate-500">Langkah {stepIndex + 1} dari 3</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all"
          >
            <X size={16} />
          </button>
        </div>

        {/* Progress */}
        <div className="h-0.5 bg-white/5 flex-shrink-0">
          <div
            className="h-full bg-gradient-to-r from-sky-400 to-blue-500 transition-all duration-500"
            style={{ width: `${((stepIndex + 1) / 3) * 100}%` }}
          />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Step 1: Game */}
          {step === 'game' && (
            <div className="p-6 flex flex-col gap-4">
              <p className="text-sm text-slate-400 mb-2">Game mana yang ingin kamu top up?</p>
              {(Object.keys(gameData) as GameKey[]).map((key) => {
                const g = gameData[key];
                return (
                  <button
                    key={key}
                    onClick={() => { setSelectedGame(key); setStep('details'); }}
                    className="w-full bg-white/3 hover:bg-white/5 rounded-2xl p-4 border border-white/8 hover:border-sky-500/30 text-left flex items-center gap-4 transition-all duration-200 group"
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${g.color} flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      {g.icon}
                    </div>
                    <div>
                      <div className="font-bold text-white text-base">{g.name}</div>
                      <div className="text-sm text-slate-400">{g.currency}</div>
                      <div className="text-xs text-slate-500 mt-1">
                        {g.packages[0].price} – {g.packages[g.packages.length - 1].price}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Step 2: Details */}
          {step === 'details' && game && (
            <div className="p-6 flex flex-col gap-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2">
                  <User size={14} className={game.textActive} />
                  {game.idLabel}
                </label>
                <input
                  type="text"
                  value={playerId}
                  onChange={(e) => { setPlayerId(e.target.value); setIdError(''); }}
                  placeholder={game.idPlaceholder}
                  autoComplete="off"
                  className={`w-full bg-white/[0.06] border rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 transition-all duration-200 outline-none focus:ring-2 focus:ring-sky-500/60 focus:border-sky-500/60 ${idError ? 'border-red-500/60' : 'border-white/10'}`}
                />
                {idError && (
                  <div className="flex items-center gap-1.5 mt-2 text-red-400 text-xs">
                    <AlertCircle size={12} /> {idError}
                  </div>
                )}
                <p className="text-xs text-slate-600 mt-2">{game.idHint}</p>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-3">
                  <Package size={14} className={game.textActive} />
                  Pilih Paket
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {game.packages.map((pkg) => {
                    const active = selectedPackage === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        onClick={() => { setSelectedPackage(pkg.id); setIdError(''); }}
                        className={`rounded-xl p-3.5 text-left border transition-all duration-200 ${
                          active
                            ? `${game.borderActive} ${game.bgActive}`
                            : 'border-white/8 bg-white/3 hover:border-white/20 hover:bg-white/5'
                        }`}
                      >
                        <div className={`text-sm font-bold mb-0.5 ${active ? game.textActive : 'text-white'}`}>
                          {pkg.label}
                        </div>
                        <div className="text-xs text-slate-400">{pkg.price}</div>
                        {active && (
                          <div className={`flex items-center gap-1 mt-1.5 text-xs ${game.textActive}`}>
                            <CheckCircle size={10} /> Dipilih
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button onClick={validateAndProceed} className="btn-primary w-full py-3.5 rounded-xl text-sm mt-2">
                <span>Lanjut ke Review</span>
              </button>
            </div>
          )}

          {/* Step 3: Confirm */}
          {step === 'confirm' && game && selectedPkg && (
            <div className="p-6 flex flex-col gap-6">
              <div className="bg-white/3 border border-white/10 rounded-2xl p-5 flex flex-col gap-4">
                <div className="flex items-center gap-3 pb-3 border-b border-white/8">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center text-2xl`}>
                    {game.icon}
                  </div>
                  <div>
                    <div className="font-bold text-white">{game.name}</div>
                    <div className="text-xs text-slate-500">Ringkasan Order</div>
                  </div>
                </div>
                {[
                  { label: game.idLabel, value: playerId },
                  { label: 'Paket', value: selectedPkg.label },
                  { label: 'Harga', value: selectedPkg.price },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between items-center">
                    <span className="text-sm text-slate-400">{row.label}</span>
                    <span className="text-sm font-semibold text-white">{row.value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-4">
                <p className="text-xs text-slate-400 leading-relaxed">
                  <span className="text-green-400 font-semibold">Cara order:</span> Tap tombol di bawah untuk buka WhatsApp. Pesan sudah terisi otomatis — kirim saja dan admin akan konfirmasi pembayaran dan proses order kamu.
                </p>
              </div>

              <button
                onClick={openWhatsApp}
                className="w-full flex items-center justify-center gap-3 bg-[#25d366] hover:bg-[#1cb151] text-white font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30 hover:-translate-y-0.5 text-base"
              >
                <MessageCircle size={20} /> Order via WhatsApp
              </button>

              <p className="text-center text-xs text-slate-600">
                Dengan memesan kamu setuju dengan ketentuan kami. Semua order diproses dalam 5 menit.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
