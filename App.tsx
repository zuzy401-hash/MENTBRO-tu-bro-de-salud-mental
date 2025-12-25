import React, { useState } from 'react';
import { ViewState, TOPICS } from './types';
import { 
  Activity, 
  MessageCircle, 
  Phone, 
  Book, 
  Menu, 
  X, 
  LogOut, 
  ShieldAlert,
  CreditCard,
  User,
  Heart,
  Brain,
  Users,
  Briefcase,
  ClipboardCheck
} from 'lucide-react';
import { EmergencyKit } from './components/EmergencyKit';
import { AIChat } from './components/AIChat';
import { Specialists } from './components/Specialists';
import { Library } from './components/Library';
import { Tests } from './components/Tests';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.LANDING);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const toggleAuth = () => {
    if (isAuthenticated) {
      setIsAuthenticated(false);
      setView(ViewState.LANDING);
    } else {
      setIsAuthenticated(true);
      setView(ViewState.DASHBOARD);
    }
  };

  // Blog Content for Landing Page
  const BLOG_TOPICS = [
    { title: "Autismo", desc: "No es que seas raro, es que tu sistema operativo es diferente. Aquí aprendemos los trucos para que el mundo no sea tan ruidoso.", icon: <Brain className="text-purple-500" /> },
    { title: "Adicciones", desc: "¿Esa costumbre se volvió el jefe? Vamos a quitarle el volante y devolvértelo a ti, sin regaños ni juicios.", icon: <ShieldAlert className="text-red-500" /> },
    { title: "Depresión", desc: "Esa nube gris que no se va. A veces solo necesitas a alguien que se siente contigo hasta que salga el sol de nuevo.", icon: <Activity className="text-blue-500" /> },
    { title: "Ansiedad", desc: "Cuando la cabeza va a mil por hora y sientes que explotas. Te enseñamos a frenar esa montaña rusa mental.", icon: <Activity className="text-yellow-500" /> },
    { title: "Terapia de Pareja", desc: "¿Mucho drama y poca calma? Aprendan a ser 'Equipo vs Problema' en lugar de 'Tú vs Yo'.", icon: <Heart className="text-pink-500" /> },
    { title: "Empresas", desc: "¿El trabajo te quita la vida? Hablemos de burnout y cómo sobrevivir a la oficina sin perder la cabeza.", icon: <Briefcase className="text-slate-500" /> },
    { title: "Terapia Familiar", desc: "Porque a veces la familia es un lío. Encontremos la forma de convivir sin que vuelen los platos.", icon: <Users className="text-green-500" /> },
    { title: "Duelo", desc: "Perder a alguien duele horrible. No tienes que hacerlo solo, vamos paso a paso.", icon: <Heart className="text-slate-400" /> },
  ];

  // Components for simple views
  const Landing = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-primary-50 flex flex-col">
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 text-primary-700 font-bold text-2xl">
          <Activity size={32} />
          <span>MentBro IA</span>
        </div>
        <button onClick={() => setView(ViewState.LOGIN)} className="px-6 py-2 rounded-full border-2 border-primary-600 text-primary-600 font-bold hover:bg-primary-50 transition-colors">
          Entrar
        </button>
      </nav>
      
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center pt-10 p-6 max-w-6xl mx-auto w-full">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            Tu bro de <br/><span className="text-primary-600">Salud Mental</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            Olvídate de las palabras complicadas. Aquí hablamos claro. 
            Terapia accesible, tests rápidos y un chat que sí te entiende.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => setView(ViewState.REGISTER)} className="px-8 py-4 rounded-full bg-primary-600 text-white font-bold text-lg shadow-xl hover:bg-primary-700 transition-transform hover:-translate-y-1">
              ¡Quiero Empezar!
            </button>
            <button onClick={() => alert('Demo functionality')} className="px-8 py-4 rounded-full bg-white text-slate-700 font-bold text-lg shadow-md border border-slate-200 hover:bg-slate-50">
              Ver Planes
            </button>
          </div>
        </div>
        
        {/* Blog / Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-20">
           {BLOG_TOPICS.map((topic, i) => (
             <div key={i} className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
               <div className="mb-4 p-3 bg-slate-50 rounded-xl w-fit">
                 {topic.icon}
               </div>
               <h3 className="text-lg font-bold text-slate-800 mb-2">{topic.title}</h3>
               <p className="text-slate-600 text-sm leading-relaxed">{topic.desc}</p>
             </div>
           ))}
        </div>
      </main>
    </div>
  );

  const AuthScreen = ({ isRegister }: { isRegister: boolean }) => (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-slate-800">{isRegister ? 'Únete a la banda' : '¡Qué onda de nuevo!'}</h2>
        <div className="space-y-4">
          {isRegister && (
             <input type="text" placeholder="¿Cómo te dicen?" className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none" />
          )}
          <input type="email" placeholder="Correo" className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none" />
          <input type="password" placeholder="Contraseña secreta" className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary-500 outline-none" />
          
          <button onClick={toggleAuth} className="w-full bg-primary-600 text-white py-3 rounded-lg font-bold hover:bg-primary-700 transition-colors">
            {isRegister ? 'Darle caña' : 'Entrar'}
          </button>
        </div>
        <button onClick={() => setView(isRegister ? ViewState.LOGIN : ViewState.REGISTER)} className="w-full text-center mt-6 text-primary-600 text-sm hover:underline">
          {isRegister ? '¿Ya tienes cuenta? Entra aquí' : '¿Nuevo? Regístrate gratis'}
        </button>
        <button onClick={() => setView(ViewState.LANDING)} className="w-full text-center mt-2 text-slate-400 text-sm">
          Cancelar
        </button>
      </div>
    </div>
  );

  const Dashboard = () => (
    <div className="p-6 max-w-7xl mx-auto">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">¡Qué onda, Usuario!</h2>
        <p className="text-slate-500 text-lg">¿En qué nos enfocamos hoy?</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
        <div onClick={() => setView(ViewState.AI_THERAPIST)} className="col-span-1 md:col-span-2 bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-2xl text-white cursor-pointer hover:shadow-xl transition-all transform hover:scale-[1.01] flex flex-col justify-between h-48">
          <div>
            <MessageCircle size={32} className="mb-4 text-white/80" />
            <h3 className="text-2xl font-bold mb-1">Chat con MentBro</h3>
            <p className="text-indigo-100">Desahógate 24/7 sin rollos.</p>
          </div>
          <div className="bg-white/20 w-fit px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md">Disponible ahora</div>
        </div>
        
        <div onClick={() => setView(ViewState.TESTS)} className="bg-white p-6 rounded-2xl border border-slate-200 cursor-pointer hover:shadow-lg transition-all hover:border-primary-300 flex flex-col h-48">
          <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 mb-4">
             <ClipboardCheck size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-1">Tests Rápidos</h3>
          <p className="text-slate-500 text-sm">Checa tus síntomas con quizzes sencillos.</p>
        </div>

        <div onClick={() => setView(ViewState.SPECIALISTS)} className="bg-white p-6 rounded-2xl border border-slate-200 cursor-pointer hover:shadow-lg transition-all hover:border-primary-300 flex flex-col h-48">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
             <Phone size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-1">Especialistas</h3>
          <p className="text-slate-500 text-sm">Videollamadas con pros reales.</p>
        </div>
        
        <div onClick={() => setView(ViewState.LIBRARY)} className="bg-white p-6 rounded-2xl border border-slate-200 cursor-pointer hover:shadow-lg transition-all hover:border-primary-300 flex flex-col h-48">
          <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 mb-4">
             <Book size={24} />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-1">Biblioteca</h3>
          <p className="text-slate-500 text-sm">Guías y tesis para leer.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Activity size={20} className="text-primary-600"/> Tareas Diarias
        </h3>
        <div className="flex gap-2 flex-wrap">
           {['Dormí chido', 'Fui al gym', 'Tomé mis meds', 'Vi a mis amigos'].map(habit => (
             <button key={habit} className="px-4 py-2 rounded-full border border-slate-200 text-slate-600 hover:bg-primary-50 hover:border-primary-300 hover:text-primary-700 transition-colors">
               {habit}
             </button>
           ))}
        </div>
      </div>
    </div>
  );

  const Pricing = () => (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-8">Planes sin letra chiquita</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: 'Básico', price: 'Gratis', features: ['Acceso a la Biblioteca', '1 Chat diario', 'Tests Ilimitados'] },
          { name: 'Pro', price: '$19/mes', features: ['Chat MentBro Ilimitado', 'Kit SOS Completo', '15% desc. con Doctores', 'Historial de Tests'], active: true },
          { name: 'Premium', price: '$49/mes', features: ['Todo lo Pro', '1 Consulta Gratis/mes', 'Terapia de Grupo', 'Soporte VIP'] }
        ].map(plan => (
          <div key={plan.name} className={`rounded-2xl p-8 border ${plan.active ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-200' : 'border-slate-200 bg-white'}`}>
             <h3 className="text-xl font-bold">{plan.name}</h3>
             <div className="text-3xl font-bold my-4">{plan.price}</div>
             <ul className="space-y-3 mb-8">
               {plan.features.map(f => (
                 <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                   <Heart size={16} className="text-primary-500" /> {f}
                 </li>
               ))}
             </ul>
             <button className={`w-full py-3 rounded-xl font-bold ${plan.active ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
               Lo quiero
             </button>
          </div>
        ))}
      </div>
    </div>
  );

  // Main Render
  if (view === ViewState.EMERGENCY) {
    return <EmergencyKit onExit={() => setView(ViewState.DASHBOARD)} />;
  }

  if (view === ViewState.LANDING) return <Landing />;
  if (view === ViewState.LOGIN) return <AuthScreen isRegister={false} />;
  if (view === ViewState.REGISTER) return <AuthScreen isRegister={true} />;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar for Desktop */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex items-center justify-between">
           <div className="flex items-center gap-2 font-bold text-xl text-primary-700">
             <Activity size={28} /> MentBro
           </div>
           <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400">
             <X size={24} />
           </button>
        </div>
        
        <nav className="px-4 space-y-2 mt-4">
          <button onClick={() => setView(ViewState.DASHBOARD)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium ${view === ViewState.DASHBOARD ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Activity size={20} /> Inicio
          </button>
          <button onClick={() => setView(ViewState.AI_THERAPIST)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium ${view === ViewState.AI_THERAPIST ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <MessageCircle size={20} /> Chat MentBro
          </button>
          <button onClick={() => setView(ViewState.TESTS)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium ${view === ViewState.TESTS ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <ClipboardCheck size={20} /> Tests
          </button>
          <button onClick={() => setView(ViewState.SPECIALISTS)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium ${view === ViewState.SPECIALISTS ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Phone size={20} /> Especialistas
          </button>
          <button onClick={() => setView(ViewState.LIBRARY)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium ${view === ViewState.LIBRARY ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <Book size={20} /> Biblioteca
          </button>
           <button onClick={() => setView(ViewState.PRICING)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium ${view === ViewState.PRICING ? 'bg-primary-50 text-primary-700' : 'text-slate-600 hover:bg-slate-50'}`}>
            <CreditCard size={20} /> Suscripción
          </button>
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-100">
          <button onClick={() => setView(ViewState.EMERGENCY)} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-100 text-red-600 font-bold hover:bg-red-200 transition-colors mb-3">
            <ShieldAlert size={20} /> SOS Crisis
          </button>
          <button onClick={toggleAuth} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left font-medium text-slate-500 hover:text-slate-700">
            <LogOut size={20} /> Salir
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        <header className="bg-white border-b border-slate-200 p-4 sticky top-0 z-30 flex items-center justify-between lg:justify-end">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-slate-600">
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-3">
             <div className="text-right hidden sm:block">
               <div className="text-sm font-bold text-slate-800">María González</div>
               <div className="text-xs text-green-600 font-medium">Plan Pro</div>
             </div>
             <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
               MG
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto bg-slate-50">
          {view === ViewState.DASHBOARD && <Dashboard />}
          {view === ViewState.AI_THERAPIST && (
            <div className="p-4 md:p-6 h-full max-w-5xl mx-auto">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Chat con MentBro</h2>
              <AIChat />
            </div>
          )}
          {view === ViewState.TESTS && <Tests onStartChat={() => setView(ViewState.AI_THERAPIST)} />}
          {view === ViewState.SPECIALISTS && <Specialists />}
          {view === ViewState.LIBRARY && <Library />}
          {view === ViewState.PRICING && <Pricing />}
        </main>
      </div>
    </div>
  );
};

export default App;