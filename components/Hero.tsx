
import React from 'react';

interface HeroProps {
  onOpenSimulator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenSimulator }) => {
  return (
    <section className="relative pt-32 pb-20 ripple-bg">
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="mb-8 w-24 h-24 grayscale opacity-80">
            <i className="fas fa-brain text-6xl text-gray-400"></i>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-2 leading-none">
            LA TÉCNICA
          </h1>
          <h2 className="text-6xl md:text-8xl font-black text-[#3B66FF] mb-2 leading-none">
            FEYNMAN
          </h2>
          <h3 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 leading-none">
            APRENDIZAJE
          </h3>

          <p className="font-subtitle text-2xl md:text-3xl text-gray-700 max-w-3xl mb-12">
            Dominando el arte del aprendizaje profundo: un viaje con la técnica de Feynman
          </p>

          <div className="flex flex-col sm:flex-row gap-6 mb-16">
            <a href="#oferta" className="px-10 py-5 bg-[#3B66FF] text-white font-black text-xl rounded-sm shadow-xl transition-all transform hover:scale-105 active:scale-95 uppercase tracking-widest">
              Garantizar Ahora
            </a>
            <button 
              onClick={onOpenSimulator}
              className="px-10 py-5 border-4 border-[#3B66FF] text-[#3B66FF] font-black text-xl rounded-sm hover:bg-blue-50 transition-all uppercase tracking-widest focus:outline-none"
            >
              Probar Simulador
            </button>
          </div>

          <div className="relative w-full max-w-xl mx-auto group">
            <div className="bg-white p-2 rounded-lg shadow-2xl rotate-1 group-hover:rotate-0 transition-transform duration-500">
              <div className="aspect-[3/4] bg-[#1a2b45] rounded-lg overflow-hidden relative">
                <img 
                  src="https://picsum.photos/seed/feynman_ebook/800/1000" 
                  alt="Ebook Cover" 
                  className="w-full h-full object-cover mix-blend-overlay opacity-40"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-white">
                  <span className="text-xs uppercase tracking-[0.3em] font-bold mb-4">Advanced Learning Tactics</span>
                  <div className="w-32 h-32 mb-6 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                    <i className="fas fa-cog text-6xl animate-spin-slow"></i>
                  </div>
                  <h4 className="text-3xl font-black text-center mb-2">LA TÉCNICA</h4>
                  <h4 className="text-3xl font-black text-blue-400 text-center">FEYNMAN</h4>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-gray-200 px-12 py-3 shadow-lg z-20">
              <span className="font-bold text-gray-800 uppercase tracking-widest text-sm">La Técnica Feynman</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-[#3B66FF] translate-y-1/2 -z-0 opacity-90 rounded-[100%_100%_0_0]"></div>
    </section>
  );
};
