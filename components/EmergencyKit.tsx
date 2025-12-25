import React, { useState, useEffect } from 'react';
import { Wind, Eye, Phone, Shield, ArrowRight, CheckCircle } from 'lucide-react';

export const EmergencyKit: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const [step, setStep] = useState(1);
  const [breatheState, setBreatheState] = useState<'Inhala' | 'Sostén' | 'Exhala'>('Inhala');

  // Breathing animation logic
  useEffect(() => {
    if (step !== 1) return;
    
    const interval = setInterval(() => {
      setBreatheState(prev => {
        if (prev === 'Inhala') return 'Sostén';
        if (prev === 'Sostén') return 'Exhala';
        return 'Inhala';
      });
    }, 4000); // 4 seconds per phase

    return () => clearInterval(interval);
  }, [step]);

  const steps = [
    { id: 1, title: 'Respiración Profunda', icon: <Wind size={40} />, color: 'bg-blue-500' },
    { id: 2, title: 'Reconoce tu Entorno', icon: <Eye size={40} />, color: 'bg-green-500' },
    { id: 3, title: 'Contacto de Apoyo', icon: <Phone size={40} />, color: 'bg-yellow-500' },
    { id: 4, title: 'Lugar Seguro', icon: <Shield size={40} />, color: 'bg-purple-500' },
    { id: 5, title: 'Ayuda Profesional', icon: <CheckCircle size={40} />, color: 'bg-primary-600' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900 text-white flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-red-400 uppercase tracking-widest">Kit de Emergencia SOS</h2>
          <button onClick={onExit} className="text-slate-400 hover:text-white">Cerrar</button>
        </div>

        {/* Progress Bar */}
        <div className="flex gap-2 mb-12">
          {steps.map(s => (
            <div key={s.id} className={`h-2 flex-1 rounded-full ${s.id <= step ? s.color : 'bg-slate-700'}`} />
          ))}
        </div>

        <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-700 min-h-[400px] flex flex-col items-center justify-center text-center">
          
          {step === 1 && (
            <div className="animate-in fade-in duration-500">
              <div className={`w-48 h-48 rounded-full border-8 border-blue-500 flex items-center justify-center mb-6 transition-all duration-[4000ms] ${breatheState === 'Inhala' ? 'scale-110' : breatheState === 'Exhala' ? 'scale-90' : 'scale-100'}`}>
                <span className="text-2xl font-bold">{breatheState}</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Paso 1: Respira</h3>
              <p className="text-slate-300">Inhala por la nariz, sostén y exhala por la boca lentamente.</p>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right duration-500">
               <Eye size={80} className="text-green-500 mx-auto mb-6" />
               <h3 className="text-2xl font-bold mb-4">Paso 2: Técnica 5-4-3-2-1</h3>
               <ul className="text-left text-slate-300 space-y-2 inline-block">
                 <li>👀 5 cosas que puedas ver</li>
                 <li>✋ 4 cosas que puedas tocar</li>
                 <li>👂 3 cosas que puedas oír</li>
                 <li>👃 2 cosas que puedas oler</li>
                 <li>👅 1 cosa que puedas saborear</li>
               </ul>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right duration-500">
              <Phone size={80} className="text-yellow-500 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-4">Paso 3: Contacta a alguien</h3>
              <p className="text-slate-300 mb-6">No tienes que pasar por esto solo.</p>
              <button className="bg-yellow-600 hover:bg-yellow-700 text-white py-3 px-6 rounded-full font-semibold w-full max-w-xs mx-auto mb-2">
                Llamar a Contacto de Confianza
              </button>
            </div>
          )}

          {step === 4 && (
             <div className="animate-in fade-in slide-in-from-right duration-500">
             <Shield size={80} className="text-purple-500 mx-auto mb-6" />
             <h3 className="text-2xl font-bold mb-4">Paso 4: Visualiza tu Lugar Seguro</h3>
             <p className="text-slate-300">Cierra los ojos e imagina un lugar donde te sientas completamente tranquilo y protegido. ¿Cómo se ve? ¿A qué huele?</p>
           </div>
          )}

          {step === 5 && (
             <div className="animate-in fade-in slide-in-from-right duration-500">
             <CheckCircle size={80} className="text-primary-500 mx-auto mb-6" />
             <h3 className="text-2xl font-bold mb-4">Paso 5: Has superado la crisis</h3>
             <p className="text-slate-300 mb-6">Si aún te sientes mal, conecta con un especialista ahora.</p>
             <button onClick={onExit} className="bg-primary-600 hover:bg-primary-700 text-white py-3 px-6 rounded-full font-semibold w-full max-w-xs mx-auto">
               Volver a la App
             </button>
           </div>
          )}

        </div>

        <div className="mt-8 flex justify-end">
          {step < 5 && (
            <button 
              onClick={() => setStep(s => s + 1)}
              className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-lg transition-colors"
            >
              Siguiente <ArrowRight size={20} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};