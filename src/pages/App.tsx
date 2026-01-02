
import React, { useState } from 'react';
import { Hero } from '../../components/Hero';
import { SalesArguments } from '../../components/SalesArguments';
import { TechniqueSteps } from '../../components/TechniqueSteps';
import { EbookPreview } from '../../components/EbookPreview';
import { FeynmanSimulator } from '../../components/FeynmanSimulator';
import { Footer } from '../../components/Footer';

const chapters = [
  { title: "El Legado de Richard Feynman", desc: "Cómo el 'Gran Explicador' hackeó el sistema educativo." },
  { title: "Neurociencia del Aprendizaje", desc: "Por qué explicar es 10 veces más potente que leer pasivamente." },
  { title: "Guía Paso a Paso", desc: "El checklist definitivo para aplicar en cualquier materia." },
  { title: "Creación de Analogías Maestras", desc: "Transforma conceptos abstractos en imágenes memorables." },
  { title: "Combate al Efecto Dunning-Kruger", desc: "Cómo identificar lo que realmente no sabes." },
  { title: "Aplicación en Entornos Corporativos", desc: "Cómo usar la técnica para liderar equipos y explicar productos." },
  { title: "Aprendizaje Significativo", desc: "Integrando nuevos conocimientos con experiencias previas." }
];

const methodSteps = [
  {
    id: 1,
    title: "Explicación del Concepto",
    description: "Explica el concepto como si estuvieras enseñando a otra persona, usando un lenguaje accesible y ejemplos comprensibles.",
    icon: "fa-chalkboard-user"
  },
  {
    id: 2,
    title: "Identificación de Lagunas",
    description: "Encuentra las partes que no puedes explicar completamente o donde sientes dificultades de claridad.",
    icon: "fa-search"
  },
  {
    id: 3,
    title: "Revisión y Refinamiento",
    description: "Vuelve al material original para subsanar deficiencias y asegurar una comprensión integral.",
    icon: "fa-book-open"
  },
  {
    id: 4,
    title: "Simplificación",
    description: "Elimina jerga innecesaria, reduce la complejidad y utiliza analogías intuitivas para cristalizar el conocimiento.",
    icon: "fa-lightbulb"
  }
];

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContentModalOpen, setIsContentModalOpen] = useState(false);
  const [isMethodModalOpen, setIsMethodModalOpen] = useState(false);
  const [isSimulatorModalOpen, setIsSimulatorModalOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const openContentModal = (e?: React.MouseEvent) => {
    e?.preventDefault();
    setIsContentModalOpen(true);
    closeMenu();
  };

  const openMethodModal = (e?: React.MouseEvent) => {
    e?.preventDefault();
    setIsMethodModalOpen(true);
    closeMenu();
  };

  const openSimulatorModal = (e?: React.MouseEvent) => {
    e?.preventDefault();
    setIsSimulatorModalOpen(true);
    closeMenu();
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm z-50 border-b-2 border-gray-100 h-20">
        <div className="container mx-auto px-4 h-full flex items-center justify-between">
          <a href="#" className="text-2xl font-black text-gray-900 uppercase tracking-tighter z-50">
            FEYNMAN<span className="text-[#3B66FF]">MASTER</span>
          </a>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10 font-black text-gray-900 text-xs uppercase tracking-widest">
            <button onClick={openContentModal} className="hover:text-[#3B66FF] transition-colors focus:outline-none uppercase">Contenido</button>
            <button onClick={openMethodModal} className="hover:text-[#3B66FF] transition-colors focus:outline-none uppercase">Método</button>
            <button onClick={openSimulatorModal} className="hover:text-[#3B66FF] transition-colors focus:outline-none uppercase">Simulador</button>
            <a href="#oferta" className="bg-[#3B66FF] text-white px-8 py-3 rounded-sm hover:bg-blue-700 transition-all shadow-md active:scale-95">
              QUIERO
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={toggleMenu}
            className="md:hidden text-2xl text-gray-900 p-2 focus:outline-none z-50"
            aria-label="Toggle Menu"
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`md:hidden fixed inset-0 bg-white transition-all duration-300 transform ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
          <div className="flex flex-col items-center justify-center h-full p-8 gap-8 font-black text-gray-900 text-lg uppercase tracking-widest">
            <button onClick={openContentModal} className="py-2 border-b-2 border-transparent hover:border-[#3B66FF] focus:outline-none">Contenido</button>
            <button onClick={openMethodModal} className="py-2 border-b-2 border-transparent hover:border-[#3B66FF] focus:outline-none">El Método</button>
            <button onClick={openSimulatorModal} className="py-2 border-b-2 border-transparent hover:border-[#3B66FF] focus:outline-none">Prueba Gratis</button>
            <a href="#oferta" onClick={closeMenu} className="bg-[#3B66FF] text-white px-12 py-4 rounded-sm text-center shadow-lg active:scale-95 transition-transform uppercase">
              QUIERO
            </a>
          </div>
        </div>
      </nav>

      {/* Modal de Contenido */}
      {isContentModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsContentModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-hidden rounded-sm shadow-2xl flex flex-col border-t-8 border-[#3B66FF] animate-fadeIn">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-black uppercase tracking-tight">Estructura del Ebook</h2>
              <button onClick={() => setIsContentModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-2 transition-colors"><i className="fas fa-times text-xl"></i></button>
            </div>
            <div className="p-6 overflow-y-auto">
              <div className="space-y-6">
                {chapters.map((chapter, idx) => (
                  <div key={idx} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-10 h-10 bg-gray-50 border border-gray-100 text-[#3B66FF] flex items-center justify-center font-black rounded-sm group-hover:bg-[#3B66FF] group-hover:text-white transition-all">{idx + 1}</div>
                    <div>
                      <h4 className="font-bold text-gray-900 uppercase text-sm tracking-wide mb-1">{chapter.title}</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">{chapter.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
              <button onClick={() => setIsContentModalOpen(false)} className="flex-1 py-3 border-2 border-gray-200 text-gray-500 font-bold uppercase text-xs tracking-widest hover:bg-gray-100 transition-all">Cerrar</button>
              <a href="#oferta" onClick={() => setIsContentModalOpen(false)} className="flex-1 py-3 bg-[#3B66FF] text-white text-center font-black uppercase text-xs tracking-widest hover:bg-blue-700 transition-all shadow-md">Obtener Guía</a>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Método */}
      {isMethodModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMethodModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-sm shadow-2xl flex flex-col border-t-8 border-[#3B66FF] animate-fadeIn">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-2xl font-black uppercase tracking-tight">El Método Feynman</h2>
              <button onClick={() => setIsMethodModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-2 transition-colors"><i className="fas fa-times text-xl"></i></button>
            </div>
            <div className="p-8 overflow-y-auto">
              <div className="grid sm:grid-cols-2 gap-8">
                {methodSteps.map((step) => (
                  <div key={step.id} className="p-6 bg-gray-50 rounded-sm border border-gray-100 hover:border-blue-200 transition-colors">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-10 h-10 bg-[#3B66FF] text-white flex items-center justify-center font-black rounded-full shadow-md">{step.id}</div>
                      <i className={`fas ${step.icon} text-[#3B66FF] text-xl opacity-60`}></i>
                    </div>
                    <h4 className="font-black text-gray-900 uppercase text-sm mb-2 tracking-tight">{step.title}</h4>
                    <p className="text-gray-600 text-xs leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
              <button onClick={() => setIsMethodModalOpen(false)} className="flex-1 py-4 border-2 border-gray-200 text-gray-500 font-bold uppercase text-xs tracking-widest hover:bg-gray-100 transition-all">Entendido</button>
              <a href="#oferta" onClick={() => setIsMethodModalOpen(false)} className="flex-1 py-4 bg-[#3B66FF] text-white text-center font-black uppercase text-xs tracking-widest hover:bg-blue-700 transition-all shadow-md">Dominar el Método</a>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Simulador */}
      {isSimulatorModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsSimulatorModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-4xl max-h-[95vh] overflow-hidden rounded-sm shadow-2xl flex flex-col border-t-8 border-[#3B66FF] animate-fadeIn">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tight">IA Feynman Simulator</h2>
                <p className="text-gray-500 text-[10px] uppercase tracking-widest mt-1">Cognitive Engine v4.0</p>
              </div>
              <button onClick={() => setIsSimulatorModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-2 transition-colors"><i className="fas fa-times text-xl"></i></button>
            </div>
            <div className="flex-1 overflow-y-auto bg-gray-50">
              <div className="p-4 md:p-8">
                <FeynmanSimulator isInsideModal={true} />
              </div>
            </div>
            <div className="p-4 bg-white border-t border-gray-100 text-center">
              <button onClick={() => setIsSimulatorModalOpen(false)} className="text-gray-400 font-bold uppercase text-[10px] tracking-widest hover:text-gray-600 transition-colors">Cerrar Simulador</button>
            </div>
          </div>
        </div>
      )}

      <main>
        <Hero onOpenSimulator={openSimulatorModal} />
        
        <section className="py-12 bg-gray-50 border-b border-gray-200">
          <div className="container mx-auto px-4">
            <p className="text-center text-gray-400 text-xs uppercase tracking-[0.3em] font-bold mb-8">Utilizado por estudiantes de élite</p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-30 grayscale contrast-125">
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-5" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="h-5" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/01/LinkedIn_Logo.svg" alt="LinkedIn" className="h-5" />
              <span className="font-black text-xl text-gray-900 italic">HARVARD</span>
            </div>
          </div>
        </section>

        <SalesArguments />
        <TechniqueSteps />
        <EbookPreview />
        
        {/* Simulador na página ainda existe como seção visual, mas o botão no Hero e Menu abrem o modal */}
        <FeynmanSimulator />

        <section className="py-24 bg-[#F3F4F6]">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-5xl font-black mb-16 uppercase">CAPÍTULO 8: EL PODER TRANSFORMADOR</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "MARIANA SILVA", role: "Estudiante de Medicina", text: "Mis notas en bioquímica subieron drásticamente. El ebook enseña a identificar las lagunas antes de que llegue el examen." },
                { name: "CARLOS ROCHA", role: "Ingeniero de Software", text: "El capítulo sobre analogías cambió mi forma de presentar proyectos técnicos a clientes no especialistas." },
                { name: "ANA BEATRIZ", role: "Opositora", text: "La revisión constante y el simulador de IA garantizaron mi retención a largo plazo. Vale cada centavo." }
              ].map((t, idx) => (
                <div key={idx} className="p-10 bg-white rounded-sm text-left shadow-sm border-t-4 border-[#3B66FF] hover:shadow-xl transition-shadow">
                  <p className="text-gray-700 italic mb-8 leading-relaxed">"{t.text}"</p>
                  <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                    <img src={`https://picsum.photos/seed/${idx + 50}/100`} alt={t.name} className="w-12 h-12 rounded-full grayscale" />
                    <div>
                      <div className="font-black text-sm uppercase">{t.name}</div>
                      <div className="text-xs text-gray-500 font-bold">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 bg-[#1a2b45] text-white relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-full opacity-10 ripple-bg"></div>
           <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase leading-tight">ENSEÑAR ES APRENDER</h2>
            <p className="text-xl text-blue-200 mb-12 max-w-2xl mx-auto font-subtitle">Inicia tu viaje hacia el dominio intelectual hoy mismo.</p>
            <a href="#oferta" className="inline-block px-16 py-7 bg-[#3B66FF] text-white font-black text-2xl rounded-sm shadow-2xl hover:bg-blue-500 transition-all transform hover:scale-105 uppercase tracking-widest">
              QUIERO MI EBOOK AHORA
            </a>
          </div>
        </section>
      </main>

      <Footer 
        onOpenMethod={() => setIsMethodModalOpen(true)} 
        onOpenSimulator={() => setIsSimulatorModalOpen(true)}
      />
    </div>
  );
};

export default App;
