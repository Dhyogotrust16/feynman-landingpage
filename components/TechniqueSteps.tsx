
import React from 'react';
import { Step } from '../types';

const steps: Step[] = [
  {
    id: 1,
    title: "Explicación del Concepto",
    description: "Explica el concepto como si estuvieras enseñando a otra persona, usando un lenguaje accesible y ejemplos comprensibles.",
    icon: "fa-chalkboard-user"
  },
  {
    id: 2,
    title: "Identificación de Lagunas",
    description: "Encuentra las partes que no puedes explicar completamente or donde sientes dificultades de claridad.",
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

export const TechniqueSteps: React.FC = () => {
  return (
    <section id="metodo" className="py-24 bg-white relative scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-20">
          <h2 className="text-5xl font-black text-gray-900 mb-4 uppercase">MÉTODO</h2>
          <div className="w-24 h-2 bg-[#3B66FF]"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border border-gray-200">
          {steps.map((step) => (
            <div key={step.id} className="p-10 border-r border-b border-gray-100 hover:bg-gray-50 transition-colors relative overflow-hidden group">
              <div className="text-8xl font-black text-gray-100 absolute -top-4 -right-4 group-hover:text-blue-50 transition-colors">
                {step.id}
              </div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-[#3B66FF] text-white flex items-center justify-center mb-8 shadow-lg">
                  <i className={`fas ${step.icon} text-2xl`}></i>
                </div>
                <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter leading-tight">
                  {step.id}. {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
