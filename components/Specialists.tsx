import React, { useState } from 'react';
import { Video, Star, Clock, CreditCard, X, Mic, MicOff, Video as VideoIcon, VideoOff, PhoneOff } from 'lucide-react';
import { Specialist } from '../types';

const MOCK_SPECIALISTS: Specialist[] = [
  { id: 1, name: "Dr. Ana García", specialty: "Autismo y Desarrollo", rating: 4.9, image: "https://picsum.photos/100/100?random=1", price: 50, available: true },
  { id: 2, name: "Lic. Carlos Ruiz", specialty: "Adicciones y Trauma", rating: 4.8, image: "https://picsum.photos/100/100?random=2", price: 45, available: true },
  { id: 3, name: "Dra. Elena Torres", specialty: "Ansiedad y Depresión", rating: 5.0, image: "https://picsum.photos/100/100?random=3", price: 60, available: false },
  { id: 4, name: "Lic. Miguel Angel", specialty: "Duelo y Pérdida", rating: 4.7, image: "https://picsum.photos/100/100?random=4", price: 40, available: true },
];

export const Specialists: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState<Specialist | null>(null);
  const [inCall, setInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  const startCall = (doc: Specialist) => {
    setSelectedDoc(doc);
    setInCall(true);
  };

  const endCall = () => {
    setInCall(false);
    setSelectedDoc(null);
  };

  if (inCall && selectedDoc) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex flex-col">
        <div className="flex-1 relative">
          <img src={selectedDoc.image} alt="Doctor" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="text-center text-white">
                <div className="animate-pulse bg-white/20 p-4 rounded-full mb-4 inline-block">
                  <Video size={48} />
                </div>
                <h2 className="text-2xl font-bold">{selectedDoc.name}</h2>
                <p className="text-slate-300">Conectando...</p>
             </div>
          </div>
          {/* Self view */}
          <div className="absolute bottom-4 right-4 w-32 h-48 bg-slate-800 rounded-lg border-2 border-slate-700 overflow-hidden">
             <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-500 text-xs">
                {camOn ? "Tu Cámara" : "Cámara Apagada"}
             </div>
          </div>
        </div>
        
        <div className="h-20 bg-slate-900 flex items-center justify-center gap-6">
          <button onClick={() => setMicOn(!micOn)} className={`p-4 rounded-full ${micOn ? 'bg-slate-700 text-white' : 'bg-red-500 text-white'}`}>
            {micOn ? <Mic size={24}/> : <MicOff size={24}/>}
          </button>
          <button onClick={() => setCamOn(!camOn)} className={`p-4 rounded-full ${camOn ? 'bg-slate-700 text-white' : 'bg-red-500 text-white'}`}>
            {camOn ? <VideoIcon size={24}/> : <VideoOff size={24}/>}
          </button>
          <button onClick={endCall} className="p-4 rounded-full bg-red-600 text-white hover:bg-red-700">
            <PhoneOff size={24} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-slate-800 mb-6">Especialistas Certificados</h2>
      <p className="text-slate-600 mb-8 max-w-2xl">
        Conecta a través de videollamada segura con terapeutas ocupacionales y psicólogos verificados.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_SPECIALISTS.map(doc => (
          <div key={doc.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col transition-all hover:shadow-md">
            <div className="flex items-start justify-between mb-4">
              <div className="flex gap-4">
                <img src={doc.image} alt={doc.name} className="w-16 h-16 rounded-full object-cover border-2 border-slate-100" />
                <div>
                  <h3 className="font-bold text-lg text-slate-900">{doc.name}</h3>
                  <p className="text-sm text-primary-600 font-medium">{doc.specialty}</p>
                  <div className="flex items-center gap-1 text-yellow-500 text-sm mt-1">
                    <Star size={14} fill="currentColor" />
                    <span>{doc.rating}</span>
                  </div>
                </div>
              </div>
              <div className={`w-3 h-3 rounded-full ${doc.available ? 'bg-green-500' : 'bg-slate-300'}`} title={doc.available ? "Disponible" : "No disponible"} />
            </div>

            <div className="mt-auto space-y-3">
              <div className="flex items-center justify-between text-sm text-slate-500 bg-slate-50 p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <CreditCard size={16} />
                  <span>Consulta 50 min</span>
                </div>
                <span className="font-bold text-slate-900">${doc.price} USD</span>
              </div>
              
              <button 
                onClick={() => startCall(doc)}
                disabled={!doc.available}
                className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 font-medium transition-colors ${
                  doc.available 
                    ? 'bg-primary-600 hover:bg-primary-700 text-white' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Video size={18} />
                {doc.available ? 'Iniciar Videollamada' : 'No Disponible'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};