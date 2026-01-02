
import React from 'react';

interface FooterProps {
  onOpenMethod: () => void;
  onOpenSimulator: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenMethod, onOpenSimulator }) => {
  return (
    <footer className="bg-white border-t-8 border-[#3B66FF]">
      <div className="container mx-auto px-4 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <div>
            <div className="text-3xl font-black text-gray-900 mb-4 uppercase">
              FEYNMAN<span className="text-[#3B66FF]">MASTER</span>
            </div>
            <p className="max-w-xs text-gray-500 text-sm">
              Dominando el arte del aprendizaje profundo a través de la metodología científica más eficaz de la historia.
            </p>
          </div>
          <nav className="grid grid-cols-2 gap-x-12 gap-y-4">
            <button 
              onClick={onOpenMethod}
              className="font-bold text-gray-900 hover:text-[#3B66FF] uppercase text-xs tracking-widest text-left focus:outline-none"
            >
              El Método
            </button>
            <button 
              onClick={onOpenSimulator}
              className="font-bold text-gray-900 hover:text-[#3B66FF] uppercase text-xs tracking-widest text-left focus:outline-none"
            >
              IA Simulador
            </button>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="font-bold text-gray-900 hover:text-[#3B66FF] uppercase text-xs tracking-widest text-left focus:outline-none"
            >
              Contenido
            </button>
            <a href="#oferta" className="font-bold text-[#3B66FF] uppercase text-xs tracking-widest">Comprar</a>
          </nav>
        </div>
      </div>
      
      <div className="bg-[#3B66FF] py-6 px-12 flex justify-between items-center text-white overflow-hidden relative">
        <div className="font-bold uppercase tracking-[0.4em] text-sm opacity-80">La Técnica Feynman</div>
        <div className="absolute right-12 bottom-0 leading-none font-black text-[12rem] opacity-20 pointer-events-none select-none">
          42
        </div>
        <div className="text-sm font-bold opacity-80 z-10">© {new Date().getFullYear()}</div>
      </div>
    </footer>
  );
};
