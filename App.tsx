import React, { useState, useCallback } from 'react';
import Wheel from './components/Wheel';
import ResultModal from './components/ResultModal';
import { PRIZES, WHEEL_SIZE } from './constants';
import { Prize } from './types';
import { generateCongratulation } from './services/geminiService';

const App: React.FC = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedPrize, setSelectedPrize] = useState<Prize | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState("");
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const handleSpin = useCallback(() => {
    if (isSpinning) return;

    setIsSpinning(true);
    setIsModalOpen(false);
    setSelectedPrize(null);
    setAiMessage("");

    // Determine winner
    const randomIndex = Math.floor(Math.random() * PRIZES.length);
    const winningPrize = PRIZES[randomIndex];

    // Calculate rotation
    const segmentAngle = 360 / PRIZES.length;
    // Add random offset for realism (center of wedge +/- margin)
    const randomOffset = Math.random() * (segmentAngle - 10) - (segmentAngle / 2 - 5); 
    
    // Index 0 is at Top (when rotation is 0).
    // To land on Index i: target rotation places Index i at Top.
    // Index i center is at: i * segmentAngle + segmentAngle/2
    // We want to rotate backwards (or complement forward) to bring that point to 0.
    const indexCenter = randomIndex * segmentAngle + segmentAngle / 2;
    const targetRotationRelativeToZero = 360 - indexCenter + randomOffset;
    
    // Minimum spins (e.g. 5 full rotations)
    const minSpins = 5;
    const currentRotationMod = rotation % 360;
    const distToTarget = targetRotationRelativeToZero - currentRotationMod;
    
    const finalRotation = rotation + (360 * minSpins) + (distToTarget >= 0 ? distToTarget : distToTarget + 360);

    setRotation(finalRotation);
    setSelectedPrize(winningPrize);

  }, [isSpinning, rotation]);

  const handleSpinEnd = () => {
    setIsSpinning(false);
    if (selectedPrize) {
      setIsModalOpen(true);
      fetchAiMessage(selectedPrize);
    }
  };

  const fetchAiMessage = async (prize: Prize) => {
    setIsLoadingAi(true);
    try {
      const msg = await generateCongratulation(prize);
      setAiMessage(msg);
    } catch (e) {
      setAiMessage("恭喜你！這是一個很棒的獎勵喔！");
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <div className="min-h-screen bg-pattern-dots flex flex-col items-center py-10 px-4 font-sans overflow-hidden">
      
      {/* Decorative Badge */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 bg-white border-4 border-retro-dark px-4 py-2 rotate-[-5deg] shadow-retro-bold z-0 hidden md:block">
         <span className="font-display font-bold text-retro-teal text-xl">Good Job!</span>
      </div>

      <div className="absolute top-4 right-4 md:top-8 md:right-8 bg-retro-yellow border-4 border-retro-dark rounded-full w-16 h-16 flex items-center justify-center rotate-[10deg] shadow-retro-bold z-0 hidden md:block">
         <span className="text-2xl">🌟</span>
      </div>

      {/* Header */}
      <header className="text-center mb-8 relative z-10 mt-6">
        <h1 className="text-5xl md:text-6xl font-black text-white tracking-widest font-display text-outline-lg leading-tight">
          <span className="text-retro-red">幸運</span>
          <span className="text-retro-yellow">大</span>
          <span className="text-retro-teal">轉盤</span>
        </h1>
        <div className="mt-4 inline-block bg-white border-2 border-retro-dark px-6 py-2 rounded-full shadow-retro rotate-1">
          <p className="text-retro-dark font-bold text-lg font-display">
            ✨ 今天的幸運星是你嗎？ ✨
          </p>
        </div>
      </header>

      {/* Main Wheel Area */}
      <main className="flex-grow flex flex-col items-center justify-center relative w-full max-w-lg z-10">
        
        {/* Wheel Container with Stand */}
        <div className="relative mb-12">
            {/* The Wheel Stand (Triangle) */}
            <div className="absolute top-[90%] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[80px] border-b-retro-dark z-0"></div>
            <div className="absolute top-[90%] left-1/2 -translate-x-1/2 translate-y-2 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[70px] border-b-gray-300 z-0"></div>

            {/* Wheel Border/Case */}
            <div className="p-3 bg-retro-dark rounded-full shadow-2xl">
              <div className="p-2 bg-white rounded-full border-4 border-dashed border-gray-300">
                <Wheel 
                  prizes={PRIZES} 
                  rotation={rotation} 
                  size={Math.min(window.innerWidth - 60, WHEEL_SIZE)} 
                  onTransitionEnd={handleSpinEnd}
                />
              </div>
            </div>
        </div>

        {/* Big Retro Button */}
        <button
          onClick={handleSpin}
          disabled={isSpinning}
          className={`
            relative group w-64 h-20 rounded-2xl text-3xl font-black transition-all duration-150 transform
            font-display tracking-wide border-4 border-retro-dark
            ${isSpinning 
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed translate-y-[6px] shadow-none' 
              : 'bg-retro-red text-white shadow-retro-bold hover:shadow-retro-bold-hover hover:translate-y-[3px] active:translate-y-[6px] active:shadow-none'
            }
          `}
        >
          {isSpinning ? "轉動中..." : "GO! 開始"}
        </button>

      </main>

      {/* Footer */}
      <footer className="mt-10 mb-4 px-6 py-3 bg-white/80 backdrop-blur border-2 border-retro-dark rounded-xl shadow-retro">
        <p className="text-retro-dark font-bold font-display">
           🎁 老師的貼心小禮物等你拿！
        </p>
      </footer>

      {/* Result Modal */}
      <ResultModal 
        prize={selectedPrize}
        aiMessage={aiMessage}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isLoading={isLoadingAi}
      />

    </div>
  );
};

export default App;