
import React, { useState, useEffect } from 'react';
import { Printer, Scissors, Heart, Calendar, User, CheckCircle, Palette, Sun, Moon, Sparkles, ShieldCheck } from 'lucide-react';
import { INITIAL_WEEKS } from './constants';
import { Week } from './types';

const App: React.FC = () => {
  const [userName, setUserName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [weeks, setWeeks] = useState<Week[]>(INITIAL_WEEKS);
  const [bgType, setBgType] = useState<'white' | 'purple'>('white');
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      // Largura alvo do planner A4 em paisagem (297mm)
      const targetWidth = 1122.52; // Aproximadamente 297mm em 96dpi
      const padding = window.innerWidth < 640 ? 20 : 40; // Menos padding no mobile
      const availableWidth = window.innerWidth - padding;
      
      if (availableWidth < targetWidth) {
        setScale(availableWidth / targetWidth);
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleTask = (weekId: number, taskId: string) => {
    setWeeks(prev => prev.map(week => {
      if (week.id === weekId) {
        return {
          ...week,
          tasks: week.tasks.map(task => 
            task.id === taskId ? { ...task, completed: !task.completed } : task
          )
        };
      }
      return week;
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col items-center py-6 md:py-10 px-4 sm:px-8 bg-[#fdfaff] min-h-screen transition-colors duration-500 overflow-x-hidden">
      
      {/* Page Title Hook */}
      <div className="no-print w-full max-w-[1122px] text-center mb-8">
        <h2 className="title-font text-3xl md:text-4xl lg:text-5xl font-bold text-[#C5A028] uppercase tracking-tight drop-shadow-sm leading-tight">
          ATIVE O CRESCIMENTO ACELERADO
        </h2>
        <p className="text-[#4B0082] font-semibold text-lg md:text-xl tracking-widest mt-2 opacity-80 uppercase">
          Encorpe suas pontas em 30 dias com Jéssica
        </p>
      </div>

      {/* Controls Bar */}
      <div className="no-print mb-10 w-full max-w-[1122px] flex flex-col gap-6 bg-white p-6 md:p-8 rounded-[2.5rem] shadow-2xl shadow-purple-100 border border-purple-100">
        <div className="flex flex-col lg:flex-row gap-6 lg:items-end justify-between">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex gap-5 items-end flex-grow">
            <div className="flex flex-col flex-grow lg:max-w-xs">
              <label className="text-[11px] font-black text-purple-900 uppercase tracking-widest mb-2 ml-1 flex items-center gap-2">
                <User size={14} className="text-[#C5A028]" /> Nome da Rapunzel
              </label>
              <input 
                type="text" 
                placeholder="Seu nome oficial..." 
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="px-5 py-3.5 bg-purple-50/40 border border-purple-100 rounded-2xl focus:ring-2 focus:ring-purple-400 outline-none transition-all text-purple-900 font-medium placeholder:text-purple-300 shadow-inner"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-[11px] font-black text-purple-900 uppercase tracking-widest mb-2 ml-1 flex items-center gap-2">
                <Calendar size={14} className="text-[#C5A028]" /> Data de Início
              </label>
              <input 
                type="date" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="px-5 py-3.5 bg-purple-50/40 border border-purple-100 rounded-2xl focus:ring-2 focus:ring-purple-400 outline-none transition-all text-purple-900 font-medium shadow-inner"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-[11px] font-black text-purple-900 uppercase tracking-widest mb-2 ml-1 flex items-center gap-2">
                <Palette size={14} className="text-[#C5A028]" /> Cor do Fundo
              </label>
              <div className="flex bg-purple-50 p-1.5 rounded-2xl border border-purple-100 shadow-inner">
                <button 
                  onClick={() => setBgType('white')}
                  className={`flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${bgType === 'white' ? 'bg-white shadow-md text-purple-900' : 'text-purple-400 hover:text-purple-600'}`}
                >
                  <Sun size={14} /> Branco
                </button>
                <button 
                  onClick={() => setBgType('purple')}
                  className={`flex-1 flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${bgType === 'purple' ? 'bg-[#FDFBFF] shadow-md text-purple-900' : 'text-purple-400 hover:text-purple-600'}`}
                >
                  <Moon size={14} /> Lilás
                </button>
              </div>
            </div>
          </div>
          
          <button 
            onClick={handlePrint}
            className="w-full lg:w-auto flex items-center justify-center gap-3 bg-gradient-to-br from-[#4B0082] via-[#6A0DAD] to-[#800080] text-white px-12 py-5 rounded-[1.5rem] hover:shadow-2xl hover:shadow-purple-200 transition-all font-black text-base shadow-xl transform active:scale-95 group"
          >
            <Printer size={22} className="group-hover:animate-bounce" /> GERAR PLANNER PDF
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-4 flex gap-4 items-center">
            <div className="bg-white p-2.5 rounded-full shadow-sm">
              <Sparkles size={20} className="text-amber-500" />
            </div>
            <p className="text-xs text-amber-900 leading-relaxed">
              <strong>Impressão Premium:</strong> Prefira papel <strong>Matte 180g</strong> para um acabamento chique e sem reflexos na parede.
            </p>
          </div>
          <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-4 flex gap-4 items-center">
             <div className="bg-white p-2.5 rounded-full shadow-sm">
              <ShieldCheck size={20} className="text-indigo-500" />
            </div>
            <p className="text-xs text-indigo-900 leading-relaxed">
              <strong>Proteção Jéssica:</strong> Emplastiﬁcar o seu cronograma garante que ele dure os 30 dias intacto contra a umidade!
            </p>
          </div>
        </div>
      </div>

      {/* Preview Container - Scaled precisely */}
      <div 
        className="w-full flex justify-center no-print" 
        style={{ 
          height: `${210 * scale}mm`, 
          marginBottom: '5rem'
        }}
      >
        <div 
          className="scale-container shrink-0" 
          style={{ 
            transform: `scale(${scale})`,
            width: '297mm',
            height: '210mm'
          }}
        >
          <PlannerSheet 
            userName={userName} 
            startDate={startDate} 
            weeks={weeks} 
            bgType={bgType} 
            toggleTask={toggleTask} 
            isPrint={false}
          />
        </div>
      </div>

      {/* Actual printing container */}
      <div className="hidden print-only-container">
        <PlannerSheet 
            userName={userName} 
            startDate={startDate} 
            weeks={weeks} 
            bgType={bgType} 
            toggleTask={toggleTask} 
            isPrint={true}
          />
      </div>

      <div className="no-print mt-4 max-w-2xl text-center flex flex-col items-center gap-3 mb-20 opacity-60">
        <div className="flex items-center gap-2 text-[#4B0082] font-bold">
          <CheckCircle size={18} />
          <span className="text-xs uppercase tracking-[0.2em]">Exibição Completa Ativada</span>
        </div>
        <p className="text-[10px] text-gray-400 font-medium">Design by Jéssica • Protocolo Rapunzel Oficial</p>
      </div>
    </div>
  );
};

const PlannerSheet: React.FC<{
  userName: string,
  startDate: string,
  weeks: Week[],
  bgType: string,
  toggleTask: (w: number, t: string) => void,
  isPrint: boolean
}> = ({ userName, startDate, weeks, bgType, toggleTask, isPrint }) => {
  return (
    <div 
      className={`print-area shadow-[0_40px_100px_-15px_rgba(75,0,130,0.15)] relative border-[#C5A028] flex flex-col box-border transition-colors duration-500 overflow-hidden ${bgType === 'white' ? 'bg-white' : 'bg-[#FAF7FF]'}`}
      style={{ 
        width: '297mm', 
        height: isPrint ? '100%' : '210mm', // No print usamos 100% para respeitar o container de segurança do index.html
        padding: isPrint ? '0' : '10mm',
        borderWidth: isPrint ? '0' : '10px',
        borderStyle: 'double'
      }}
    >
      
      {/* Watermark */}
      <div className="watermark script-font select-none">
        Jéssica
      </div>

      {/* Header */}
      <div className="relative z-10 flex flex-col items-center text-center mb-3 shrink-0">
        <h1 className="title-font text-[3.25rem] text-[#C5A028] font-bold tracking-tight mb-0.5 drop-shadow-sm uppercase leading-tight">
          Meu Protocolo Rapunzel <span className="text-4xl inline-block align-middle transform -translate-y-2">👸</span>
        </h1>
        <p className="text-[#4B0082] font-black text-lg tracking-[0.3em] uppercase leading-none border-t border-b border-purple-100/50 py-1.5 px-12 mb-3">
          Cronograma Oficial de 30 Dias
        </p>
        
        <div className="flex gap-12 text-[#4B0082]">
          <div className="border-b-2 border-[#C5A028] px-4 py-0.5 flex items-baseline gap-3">
            <span className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Nome:</span>
            <span className="font-bold italic text-2xl min-w-[200px] text-left leading-none tracking-tight">{userName || "_____________________"}</span>
          </div>
          <div className="border-b-2 border-[#C5A028] px-4 py-0.5 flex items-baseline gap-3">
            <span className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Início:</span>
            <span className="font-bold italic text-2xl min-w-[140px] text-left leading-none tracking-tight">{startDate ? new Date(startDate).toLocaleDateString('pt-BR') : "__ / __ / ____"}</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className={`relative z-10 grid grid-cols-4 gap-4 mb-3 p-3 rounded-3xl border border-purple-100 shadow-sm shrink-0 ${bgType === 'white' ? 'bg-purple-50/40' : 'bg-white/70'}`}>
        {[
          { icon: '🌱', title: 'Ativar', desc: 'Tônico na Raiz (Mín. 2h)' },
          { icon: '🥥', title: 'Encorpar', desc: 'Creme + Rícino Pontas' },
          { icon: '✨', title: 'Brilhar', desc: 'Hidratação + Secagem' },
          { icon: '😴', title: 'Descanso', desc: 'Apenas Reparador' }
        ].map((item, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <span className="text-2xl filter drop-shadow-sm">{item.icon}</span>
            <div>
              <p className="font-black text-[#C5A028] text-[9px] uppercase leading-none mb-0.5 tracking-tight">{item.title}</p>
              <p className="text-[8px] text-gray-500 font-bold leading-tight italic">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-row gap-4 flex-grow overflow-hidden min-h-0 mb-3">
        {/* Schedule Grid */}
        <div className="flex-grow flex flex-col gap-2 min-h-0">
          {weeks.map((week) => (
            <div key={week.id} className="flex-1 border border-purple-100 rounded-2xl overflow-hidden flex flex-col shadow-sm min-h-0 bg-white/30">
              <div className="bg-[#4B0082] text-white text-[9px] font-black py-0.5 px-5 flex justify-between items-center tracking-[0.15em]">
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#C5A028]"></div> {week.title}</span>
                <Scissors size={8} className="text-[#C5A028]" />
              </div>
              <div className={`grid grid-cols-5 flex-1 min-h-0 divide-x divide-purple-50`}>
                {week.tasks.map((task) => (
                  <div 
                    key={task.id} 
                    className={`p-1 flex flex-col justify-center items-center text-center cursor-pointer transition-all hover:bg-purple-50/50 group relative`}
                    onClick={() => toggleTask(week.id, task.id)}
                  >
                    <div className="flex items-center gap-2 mb-0.5">
                      <input 
                        type="checkbox" 
                        checked={task.completed} 
                        readOnly
                        className="cursor-pointer"
                      />
                      <span className="font-black text-[9px] text-[#4B0082] tracking-tighter">{task.day}</span>
                    </div>
                    <span className="text-2xl mb-0.5 leading-none drop-shadow-md transition-transform group-hover:scale-110">{task.emoji}</span>
                    <p className="text-[8px] font-black text-gray-800 leading-tight uppercase group-hover:text-[#4B0082] px-1 overflow-hidden text-ellipsis line-clamp-2">{task.label}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Weekend Sidebar */}
        <div className={`w-60 border-2 border-[#C5A028] rounded-[2.5rem] p-4 flex flex-col relative overflow-hidden shadow-lg shrink-0 ${bgType === 'white' ? 'bg-white' : 'bg-white/90'}`}>
           <div className="absolute -top-6 -right-6 text-purple-100">
             <Heart size={80} fill="currentColor" stroke="none" className="opacity-10" />
           </div>
           
           <h3 className="text-lg font-black text-[#4B0082] mb-3 flex items-center gap-3 border-b border-purple-100 pb-1">
             Fim de Semana 🥂
           </h3>
           
           <div className="space-y-3 flex-grow min-h-0 overflow-hidden">
              <div className="border-l-[3px] border-[#C5A028]/30 pl-3">
                <h4 className="text-[9px] font-black text-[#C5A028] uppercase tracking-widest mb-0.5">Se for lavar</h4>
                <p className="text-[9px] text-gray-600 font-bold italic leading-tight">Faça o passo de Sexta (Hidratação).</p>
              </div>
              <div className="border-l-[3px] border-[#C5A028]/30 pl-3">
                <h4 className="text-[9px] font-black text-[#C5A028] uppercase tracking-widest mb-0.5">Se for sair</h4>
                <p className="text-[9px] text-gray-600 font-bold italic leading-tight">Use protetor térmico sempre.</p>
              </div>
              <div className="border-l-[3px] border-[#C5A028]/30 pl-3">
                <h4 className="text-[9px] font-black text-[#C5A028] uppercase tracking-widest mb-0.5">Dormir</h4>
                <p className="text-[9px] text-gray-600 font-bold italic leading-tight">Fronha de cetim ou coque frouxo.</p>
              </div>
           </div>

           <div className="mt-auto pt-2 border-t border-purple-50 text-center shrink-0">
             <p className="script-font text-[2.5rem] text-[#C5A028] drop-shadow-sm leading-none py-1">Sua melhor versão</p>
           </div>
        </div>
      </div>

      {/* Footer Rules */}
      <div className="relative z-10 grid grid-cols-3 gap-6 border-t-2 border-double border-[#C5A028]/50 pt-3 shrink-0">
        <div className="flex items-start gap-2.5">
          <div className="bg-red-50 p-1.5 rounded-xl shrink-0 shadow-sm"><span className="text-red-500 font-black text-xs">🚫</span></div>
          <p className="text-[8px] text-gray-700 font-bold leading-tight">
            <span className="text-[#4B0082] font-black uppercase block mb-0.5 tracking-tighter text-[9px]">Água fervendo:</span> derrete a gordura natural. Use sempre morna ou fria!
          </p>
        </div>
        <div className="flex items-start gap-2.5">
          <div className="bg-red-50 p-1.5 rounded-xl shrink-0 shadow-sm"><span className="text-red-500 font-black text-xs">🚫</span></div>
          <p className="text-[8px] text-gray-700 font-bold leading-tight">
            <span className="text-[#4B0082] font-black uppercase block mb-0.5 tracking-tighter text-[9px]">Esfregar pontas:</span> Shampoo apenas na raiz! Pontas limpam no enxágue.
          </p>
        </div>
        <div className="flex items-start gap-2.5">
          <div className="bg-green-50 p-1.5 rounded-xl shrink-0 shadow-sm"><span className="text-green-600 font-black text-xs">✅</span></div>
          <p className="text-[8px] text-gray-700 font-bold leading-tight">
            <span className="text-[#4B0082] font-black uppercase block mb-0.5 tracking-tighter text-[9px]">Enxágue 100%:</span> Remova totalmente o Tônico e Óleo para não pesar.
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
