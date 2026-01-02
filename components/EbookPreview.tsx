
import React from 'react';

const chapters = [
  { title: "El Legado de Richard Feynman", desc: "Cómo el 'Gran Explicador' hackeó el sistema educativo." },
  { title: "Neurociencia del Aprendizaje", desc: "Por qué explicar es 10 veces más potente que leer pasivamente." },
  { title: "Guía Paso a Paso", desc: "El checklist definitivo para aplicar en cualquier materia." },
  { title: "Creación de Analogías Maestras", desc: "Transforma conceptos abstractos en imágenes memorables." },
  { title: "Combate al Efecto Dunning-Kruger", desc: "Cómo identificar lo que realmente no sabes." }
];

export const EbookPreview: React.FC = () => {
  return (
    <section id="contenido" className="py-24 bg-gray-50 overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 uppercase">¿Qué dominarás en esta guía?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Un mapa estructurado para llevar tu inteligencia al siguiente nivel.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="flex-1 space-y-6">
            {chapters.map((chapter, idx) => (
              <div key={idx} className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">{chapter.title}</h4>
                  <p className="text-gray-500 text-sm">{chapter.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div id="oferta" className="flex-1 lg:sticky lg:top-24 scroll-mt-24">
             <div className="bg-blue-900 rounded-3xl p-8 lg:p-12 text-white shadow-2xl relative">
                <div className="absolute -top-4 -right-4 bg-yellow-400 text-blue-900 px-4 py-2 rounded-lg font-black transform rotate-12 shadow-lg animate-bounce">
                  62% OFF
                </div>
                <h3 className="text-3xl font-bold mb-6">Oferta Especial de Lanzamiento</h3>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <i className="fas fa-check-circle text-green-400"></i>
                    <span>Ebook Completo (PDF + Epub)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="fas fa-check-circle text-green-400"></i>
                    <span>Planilla de Lagunas (Bono)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="fas fa-check-circle text-green-400"></i>
                    <span>Audiolibro de la Técnica (Bono)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="fas fa-check-circle text-green-400"></i>
                    <span>Acceso Vitalicio a Actualizaciones</span>
                  </div>
                </div>

                <div className="border-t border-blue-800 pt-8 mb-8">
                  <div className="text-blue-300 line-through text-lg">De $97.00</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm">Por solo</span>
                    <span className="text-5xl font-black text-yellow-400">$37.00</span>
                  </div>
                  <p className="text-blue-200 text-sm mt-2">Pago único. Sin mensualidades.</p>
                </div>

                <button className="w-full bg-yellow-400 text-blue-900 py-5 rounded-2xl font-black text-xl hover:bg-yellow-300 transition-all shadow-xl flex items-center justify-center gap-3 group">
                  QUIERO DOMINAR LA TÉCNICA
                  <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </button>
                
                <div className="mt-6 flex items-center justify-center gap-6 opacity-70 text-xs grayscale">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4" />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
