import React from 'react';
import { BookOpen, FileText, Download, Tag } from 'lucide-react';
import { Resource } from '../types';

const MOCK_RESOURCES: Resource[] = [
  { id: '1', title: 'Tesis: Intervención en Crisis Autista', author: 'Dr. R. Mendez', category: 'Autismo', abstract: 'Estudio profundo sobre técnicas sensoriales para calmar crisis en adultos jóvenes.' },
  { id: '2', title: 'Manual de Recuperación de Adicciones', author: 'Instituto Vida', category: 'Adicciones', abstract: 'Guía de 12 pasos complementada con terapia ocupacional diaria.' },
  { id: '3', title: 'El Cuerpo habla: Psicosomática', author: 'Dra. S. Connor', category: 'Psicosomática', abstract: 'Entendiendo cómo el estrés se manifiesta en dolencias físicas crónicas.' },
  { id: '4', title: 'Duelo y Ocupación', author: 'Lic. M. Juarez', category: 'Duelo', abstract: 'Cómo retomar las actividades de la vida diaria tras una pérdida significativa.' },
];

export const Library: React.FC = () => {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Biblioteca Clínica</h2>
          <p className="text-slate-600 mt-2">Tesis, artículos y guías verificadas para tu proceso.</p>
        </div>
        <div className="flex gap-2">
          {['Todos', 'Tesis', 'Guías'].map(filter => (
            <button key={filter} className="px-4 py-2 rounded-full bg-white border border-slate-200 text-sm font-medium hover:bg-slate-50 text-slate-700">
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_RESOURCES.map(res => (
          <div key={res.id} className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg transition-shadow group">
            <div className="flex items-start justify-between mb-4">
              <div className="p-3 rounded-lg bg-primary-50 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                <FileText size={24} />
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-600">
                <Tag size={12} /> {res.category}
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2">{res.title}</h3>
            <p className="text-sm text-slate-500 mb-4">Por {res.author}</p>
            <p className="text-slate-600 mb-6 line-clamp-2">{res.abstract}</p>

            <button className="flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700 text-sm">
              <Download size={16} /> Descargar PDF
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};