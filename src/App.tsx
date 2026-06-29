import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GameCards from './components/GameCards';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';

type GameKey = 'freefire' | 'roblox';

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [initialGame, setInitialGame] = useState<GameKey | null>(null);

  const openOrder = (game?: GameKey) => {
    setInitialGame(game ?? null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a]">
      <Navbar onOrderClick={() => openOrder()} />
      <Hero onOrderClick={() => openOrder()} />
      <GameCards onSelectGame={(game) => openOrder(game)} />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <Footer onOrderClick={() => openOrder()} />
      <OrderModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialGame={initialGame}
      />
    </div>
  );
}

export default App;
