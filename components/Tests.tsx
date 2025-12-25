import React, { useState } from 'react';
import { ClipboardCheck, ArrowRight, RefreshCcw, CheckCircle2 } from 'lucide-react';
import { Test } from '../types';

const TESTS_DATA: Test[] = [
  {
    id: 'ansiedad',
    title: 'Test de Ansiedad',
    description: '¿Sientes que la cabeza te va a mil y no paras? Checa esto.',
    questions: [
      { text: '¿Te sientes nervioso o al borde de un ataque de nervios a menudo?', options: ['Nunca', 'A veces', 'Seguido', 'Casi siempre'] },
      { text: '¿Te cuesta relajarte aunque quieras?', options: ['Para nada', 'Un poco', 'Bastante', 'Imposible'] },
      { text: '¿Sientes miedo a que pase algo terrible de la nada?', options: ['No', 'Rara vez', 'Frecuentemente', 'Sí, mucho'] }
    ]
  },
  {
    id: 'depresion',
    title: 'Test de "Bajón" (Depresión)',
    description: 'Para cuando la nube gris no se quiere ir.',
    questions: [
      { text: '¿Has perdido interés en cosas que antes te gustaban?', options: ['No', 'Un poco', 'Bastante', 'Totalmente'] },
      { text: '¿Te sientes cansado o con poca energía casi todos los días?', options: ['No', 'A veces', 'Casi siempre', 'Siempre'] },
      { text: '¿Tienes problemas para dormir o duermes demasiado?', options: ['Duermo bien', 'A veces', 'A menudo', 'Es un caos'] }
    ]
  },
  {
    id: 'burnout',
    title: 'Test de Burnout Laboral',
    description: '¿El trabajo te está consumiendo la vida?',
    questions: [
      { text: '¿Te sientes agotado emocionalmente por tu trabajo?', options: ['Nunca', 'Rara vez', 'A veces', 'Siempre'] },
      { text: '¿Te has vuelto más cínico o negativo sobre tu empleo?', options: ['No', 'Un poco', 'Bastante', 'Sí, odio todo'] },
      { text: '¿Sientes que no logras nada que valga la pena?', options: ['Me siento productivo', 'A veces', 'A menudo', 'Me siento inútil'] }
    ]
  }
];

export const Tests: React.FC<{ onStartChat: () => void }> = ({ onStartChat }) => {
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [result, setResult] = useState<string | null>(null);

  const startTest = (test: Test) => {
    setSelectedTest(test);
    setAnswers([]);
    setCurrentQ(0);
    setResult(null);
  };

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (currentQ < (selectedTest?.questions.length || 0) - 1) {
      setCurrentQ(prev => prev + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (finalAnswers: number[]) => {
    const score = finalAnswers.reduce((a, b) => a + b, 0);
    const maxScore = (selectedTest?.questions.length || 0) * 3;
    const percentage = (score / maxScore) * 100;

    let resText = "";
    if (percentage < 30) resText = "Todo parece estar tranquilo. ¡Sigue así!";
    else if (percentage < 60) resText = "Traes algo de carga. Sería bueno platicarlo con MentBro.";
    else resText = "Parece que traes una carga pesada. Te recomendamos mucho hablar con un especialista o usar el chat.";
    
    setResult(resText);
  };

  const reset = () => {
    setSelectedTest(null);
    setAnswers([]);
    setResult(null);
  };

  if (selectedTest) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <button onClick={reset} className="mb-4 text-slate-500 hover:text-slate-800 flex items-center gap-2">
           <RefreshCcw size={16} /> Regresar a la lista
        </button>

        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-2">{selectedTest.title}</h2>
          
          {!result ? (
            <>
              <div className="w-full bg-slate-100 h-2 rounded-full mb-8">
                <div 
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQ) / selectedTest.questions.length) * 100}%` }}
                />
              </div>
              
              <h3 className="text-xl font-medium mb-6">{selectedTest.questions[currentQ].text}</h3>
              
              <div className="space-y-3">
                {selectedTest.questions[currentQ].options.map((opt, idx) => (
                  <button 
                    key={idx}
                    onClick={() => handleAnswer(idx)}
                    className="w-full text-left p-4 rounded-xl border border-slate-200 hover:bg-primary-50 hover:border-primary-300 transition-all flex justify-between items-center group"
                  >
                    <span className="text-slate-700 font-medium">{opt}</span>
                    <ArrowRight size={16} className="text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity"/>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-8 animate-in fade-in zoom-in duration-300">
               <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mx-auto mb-6">
                 <CheckCircle2 size={40} />
               </div>
               <h3 className="text-2xl font-bold mb-4">Resultado</h3>
               <p className="text-lg text-slate-600 mb-8">{result}</p>
               
               <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl mb-8 text-sm text-yellow-800">
                 <strong>Ojo:</strong> Esto es solo un test orientativo, no un diagnóstico médico real.
               </div>

               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <button onClick={onStartChat} className="bg-primary-600 text-white px-6 py-3 rounded-full font-bold hover:bg-primary-700 transition-colors">
                   Platicar con MentBro
                 </button>
                 <button onClick={reset} className="bg-slate-100 text-slate-700 px-6 py-3 rounded-full font-bold hover:bg-slate-200 transition-colors">
                   Hacer otro test
                 </button>
               </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Tests de Autoconocimiento</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Responde unas preguntas rápidas para ver cómo andas. Sin juicios, solo para que te conozcas mejor.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TESTS_DATA.map(test => (
          <div key={test.id} className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-lg transition-all hover:border-primary-300 flex flex-col">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4">
              <ClipboardCheck size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{test.title}</h3>
            <p className="text-slate-500 mb-6 flex-1">{test.description}</p>
            <button 
              onClick={() => startTest(test)}
              className="w-full py-3 rounded-xl bg-slate-50 text-slate-700 font-bold hover:bg-primary-600 hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              Empezar Test <ArrowRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};