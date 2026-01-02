
import React, { useState } from 'react';
import { explainConcept, checkUnderstanding } from '../services/geminiService';

interface FeynmanSimulatorProps {
  isInsideModal?: boolean;
}

export const FeynmanSimulator: React.FC<FeynmanSimulatorProps> = ({ isInsideModal }) => {
  const [concept, setConcept] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [userExplanation, setUserExplanation] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [stage, setStage] = useState<'start' | 'explained' | 'feedback'>('start');

  const handleExplain = async () => {
    if (!concept) return;
    setLoading(true);
    try {
      const result = await explainConcept(concept);
      setAiResponse(result || 'Error al generar la explicación.');
      setStage('explained');
    } catch (error) {
      alert("Error al conectar con la IA. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const handleFeedback = async () => {
    if (!userExplanation) return;
    setLoading(true);
    try {
      const result = await checkUnderstanding(concept, userExplanation);
      setFeedback(result || 'Error al generar el feedback.');
      setStage('feedback');
    } catch (error) {
      alert("Error al evaluar la explicación.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setConcept('');
    setAiResponse(null);
    setUserExplanation('');
    setFeedback(null);
    setStage('start');
  };

  const containerClasses = isInsideModal 
    ? "bg-white p-6 md:p-8 shadow-xl rounded-sm min-h-[400px] relative border-t-8 border-[#3B66FF]"
    : "bg-white p-8 md:p-12 shadow-2xl rounded-sm min-h-[450px] relative border-t-8 border-[#3B66FF]";

  const sectionWrapper = isInsideModal 
    ? "max-w-4xl mx-auto" 
    : "py-24 bg-white relative scroll-mt-20";

  return (
    <section id={!isInsideModal ? "simulador" : undefined} className={sectionWrapper}>
      <div className={isInsideModal ? "" : "container mx-auto px-4 max-w-4xl"}>
        {!isInsideModal && (
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 uppercase">EXPERIENCIA INTERACTIVA</h2>
            <p className="text-gray-500 font-subtitle text-lg">Aplica la técnica en tiempo real con nuestro motor de IA</p>
            <div className="w-20 h-1.5 bg-[#3B66FF] mx-auto mt-6"></div>
          </div>
        )}

        <div className={isInsideModal ? "" : "bg-[#F3F4F6] rounded-sm p-1 md:p-12 shadow-inner border border-gray-200"}>
          <div className={containerClasses}>
            
            {stage === 'start' && (
              <div className="flex flex-col gap-8 animate-fadeIn">
                <div className="space-y-2">
                  <h3 className="text-2xl font-black uppercase tracking-tight">Paso 1: Elige un Concepto</h3>
                  <p className="text-gray-500 text-sm">¿Qué deseas dominar hoy? Escribe cualquier tema complejo.</p>
                </div>
                <input 
                  type="text" 
                  placeholder="Ej: Física Cuántica, Blockchain, Fotosíntesis..."
                  className="p-5 bg-gray-50 border-2 border-gray-100 rounded-sm focus:border-[#3B66FF] outline-none text-xl font-medium transition-all"
                  value={concept}
                  onChange={(e) => setConcept(e.target.value)}
                />
                <button 
                  onClick={handleExplain}
                  disabled={loading || !concept}
                  className="bg-[#3B66FF] text-white py-5 rounded-sm font-black text-xl uppercase tracking-widest hover:bg-blue-700 disabled:opacity-50 transition-all flex items-center justify-center gap-3 shadow-lg"
                >
                  {loading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-bolt"></i>}
                  Simplificar Ahora
                </button>
              </div>
            )}

            {stage === 'explained' && (
              <div className="flex flex-col gap-8 animate-fadeIn">
                <div className="p-8 bg-blue-50 border-l-8 border-[#3B66FF]">
                  <h3 className="font-black text-blue-900 mb-4 uppercase text-sm tracking-widest">La IA Explicó (Nivel Feynman):</h3>
                  <div className="whitespace-pre-wrap text-gray-700 leading-relaxed font-medium italic">
                    {aiResponse}
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-black uppercase tracking-tight">Tu turno de enseñar:</h3>
                  <p className="text-gray-500 text-sm">Basándote en la explicación anterior, intenta explicar el concepto con tus propias palabras.</p>
                  <textarea 
                    className="w-full p-6 bg-gray-50 border-2 border-gray-100 rounded-sm focus:border-[#3B66FF] outline-none min-h-[180px] font-medium"
                    placeholder="Tu explicación aquí..."
                    value={userExplanation}
                    onChange={(e) => setUserExplanation(e.target.value)}
                  />
                  <button 
                    onClick={handleFeedback}
                    disabled={loading || !userExplanation}
                    className="w-full bg-green-600 text-white py-5 rounded-sm font-black text-xl uppercase tracking-widest hover:bg-green-700 disabled:opacity-50 transition-all flex items-center justify-center gap-3 shadow-lg"
                  >
                    {loading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-check-double"></i>}
                    Validar mi Dominio
                  </button>
                </div>
              </div>
            )}

            {stage === 'feedback' && (
              <div className="flex flex-col gap-8 animate-fadeIn">
                <div className="p-8 bg-green-50 border-l-8 border-green-600">
                  <h3 className="font-black text-green-900 mb-4 uppercase text-sm tracking-widest">Análisis de Lagunas:</h3>
                  <div className="whitespace-pre-wrap text-gray-700 leading-relaxed font-medium">
                    {feedback}
                  </div>
                </div>
                <div className="flex justify-between items-center">
                   <button 
                    onClick={reset}
                    className="text-[#3B66FF] font-black uppercase tracking-widest text-sm border-b-2 border-transparent hover:border-[#3B66FF] transition-all"
                  >
                    <i className="fas fa-arrow-left mr-2"></i> Probar Otro Tema
                  </button>
                  {!isInsideModal && (
                    <a href="#oferta" className="text-gray-900 font-black uppercase tracking-widest text-sm flex items-center gap-2">
                      Domina más en el Ebook <i className="fas fa-chevron-right text-[#3B66FF]"></i>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
          
          {!isInsideModal && (
            <div className="mt-6 flex justify-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
              <span>Cognitive Engine v4.0</span>
              <span>•</span>
              <span>Feynman Mastery Tool</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
