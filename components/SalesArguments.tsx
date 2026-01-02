
import React from 'react';

export const SalesArguments: React.FC = () => {
  return (
    <section className="py-24 bg-[#F3F4F6]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#3B66FF] text-white p-8 inline-block mb-12 shadow-lg">
            <h2 className="text-3xl md:text-4xl font-black uppercase">ORIGEN Y CONTEXTO HISTÓRICO</h2>
          </div>
          
          <div className="bg-white p-12 shadow-xl rounded-sm border-l-8 border-[#3B66FF]">
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              "La Técnica Feynman surge de la necesidad intrínseca de comprender y dominar conceptos complejos."
            </p>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center"><i className="fas fa-times"></i></div>
                  <p className="text-gray-600"><strong>La Ilusión:</strong> Crees que aprendiste porque memorizaste la fórmula, pero fallas en la explicación lógica.</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center"><i className="fas fa-clock"></i></div>
                  <p className="text-gray-600"><strong>El Desperdicio:</strong> Repetir lecturas pasivas consume horas sin crear conexiones neuronales duraderas.</p>
                </div>
              </div>
              <div className="bg-gray-50 p-6 rounded border border-gray-100">
                <img src="https://upload.wikimedia.org/wikipedia/en/4/42/Richard_Feynman_Nobel.jpg" alt="Richard Feynman" className="w-full h-48 object-cover rounded mb-4 grayscale" />
                <p className="text-sm italic text-gray-500">"Si no puedes explicarlo de forma sencilla, es que no lo has entendido bien." - Richard Feynman</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
