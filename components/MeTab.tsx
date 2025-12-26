
import React, { useState, useRef } from 'react';
import { Camera, User, Bell, Shield, Moon, Sun, CircleHelp, LogOut, ChevronRight, Edit2, Plus, Settings, X, Sparkles, Users, Lock, ArrowRight } from 'lucide-react';

interface MeTabProps {
  profileImage: string | null;
  setProfileImage: (img: string | null) => void;
  userName: string;
  setUserName: (name: string) => void;
  streak: number;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  isClanEnabled: boolean;
  setIsClanEnabled: (val: boolean) => void;
  onLogout: () => void;
}

const MeTab: React.FC<MeTabProps> = ({ 
  profileImage, 
  setProfileImage, 
  userName, 
  setUserName, 
  streak, 
  isDarkMode, 
  setIsDarkMode,
  isClanEnabled,
  setIsClanEnabled,
  onLogout
}) => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditingName, setIsEditingName] = useState(false);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setProfileImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleClanToggle = () => {
    if (isClanEnabled) {
      // Jeśli już włączone, po prostu wyłączamy
      setIsClanEnabled(false);
    } else {
      // Jeśli wyłączone, prosimy o hasło
      setIsPasswordModalOpen(true);
      setPasswordInput('');
      setPasswordError(false);
    }
  };

  const verifyPassword = () => {
    if (passwordInput === 'Kartel') {
      setIsClanEnabled(true);
      setIsPasswordModalOpen(false);
      setPasswordError(false);
    } else {
      setPasswordError(true);
    }
  };

  const menuItems = [
    { icon: <Bell size={20} />, label: 'Powiadomienia', accent: 'text-[#FF9F0A] bg-[#FF9F0A]/10' },
    { icon: <Shield size={20} />, label: 'Prywatność i Bezpieczeństwo', accent: 'text-[#FF9F0A] bg-[#FF9F0A]/10' },
    { 
      icon: isDarkMode ? <Moon size={20} /> : <Sun size={20} />, 
      label: 'Motyw: ' + (isDarkMode ? 'Ciemny' : 'Jasny'), 
      accent: 'text-[#FF9F0A] bg-[#FF9F0A]/10', 
      isTheme: true 
    },
    { icon: <CircleHelp size={20} />, label: 'Centrum Pomocy', accent: 'text-gray-400 bg-white/5' },
  ];

  return (
    <div className="relative min-h-full">
      {/* Modal Hasła */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="bg-[#1C1F26] w-full max-w-sm rounded-[40px] border border-white/5 p-8 space-y-6 shadow-2xl">
            <div className="flex justify-between items-center">
              <div className="w-12 h-12 rounded-2xl bg-[#FF9F0A]/10 flex items-center justify-center text-[#FF9F0A]">
                <Lock size={24} />
              </div>
              <button onClick={() => setIsPasswordModalOpen(false)} className="text-gray-500 hover:text-white"><X size={24} /></button>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-black text-white uppercase tracking-tight">Dostęp Zastrzeżony</h3>
              <p className="text-xs text-gray-400 font-medium">Podaj hasło, aby odblokować System Klanowy.</p>
            </div>

            <div className="space-y-4">
              <input 
                type="password"
                autoFocus
                className={`w-full bg-white/5 p-5 rounded-2xl border ${passwordError ? 'border-red-500 animate-shake' : 'border-white/10'} text-white text-center font-black tracking-[0.5em] focus:outline-none focus:border-[#FF9F0A] transition-all`}
                placeholder="••••••"
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setPasswordError(false);
                }}
                onKeyDown={(e) => e.key === 'Enter' && verifyPassword()}
              />
              {passwordError && <p className="text-red-500 text-[10px] font-black uppercase text-center tracking-widest">Błędne hasło</p>}
            </div>

            <button 
              onClick={verifyPassword}
              className="w-full py-5 bg-[#FF9F0A] text-black font-black rounded-2xl uppercase tracking-widest text-xs flex items-center justify-center gap-2 group"
            >
              Autoryzuj <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {isSettingsOpen && (
        <div className="absolute inset-0 z-[60] bg-[var(--app-bg)] animate-in slide-in-from-right duration-300 p-8 space-y-8 overflow-y-auto scrollbar-hide">
          <div className="flex justify-between items-center">
            <h3 className="text-2xl font-black">Ustawienia</h3>
            <button onClick={() => setIsSettingsOpen(false)} className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center border border-[var(--border-color)] active:scale-90 transition-transform"><X size={24} /></button>
          </div>

          <section className="space-y-3">
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.2em] px-2 mb-4">Konto i System</h3>
            {menuItems.map((item, idx) => (
              <div 
                key={idx} 
                onClick={item.isTheme ? () => setIsDarkMode(!isDarkMode) : undefined}
                className="flex items-center p-5 bg-[var(--card-bg)] rounded-[28px] border border-[var(--border-color)] hover:opacity-80 transition-all cursor-pointer group shadow-sm"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-5 ${item.accent} transition-transform group-hover:scale-110 shadow-sm`}>{item.icon}</div>
                <span className="flex-1 font-bold text-base">{item.label}</span>
                {item.isTheme ? (
                  <div className={`w-12 h-6 rounded-full relative p-1 transition-colors ${isDarkMode ? 'bg-[#FF9F0A]' : 'bg-gray-300'}`}>
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all ${isDarkMode ? 'right-1' : 'left-1'}`}></div>
                  </div>
                ) : (
                  <ChevronRight size={18} className="text-gray-400" />
                )}
              </div>
            ))}
          </section>

          <section className="space-y-3">
            <h3 className="text-xs font-black text-gray-500 uppercase tracking-[0.2em] px-2 mb-4">Dodatkowe funkcje</h3>
            <div 
              onClick={handleClanToggle}
              className="flex items-center p-5 bg-[var(--card-bg)] rounded-[28px] border border-[var(--border-color)] hover:opacity-80 transition-all cursor-pointer group shadow-sm"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-5 text-[#FF9F0A] bg-[#FF9F0A]/10 transition-transform group-hover:scale-110 shadow-sm`}>
                <Users size={20} />
              </div>
              <div className="flex-1">
                <span className="block font-bold text-base">System Klanowy</span>
                <span className="block text-[10px] text-gray-500 font-medium">Rankingi i rywalizacja</span>
              </div>
              <div className={`w-12 h-6 rounded-full relative p-1 transition-colors ${isClanEnabled ? 'bg-[#FF9F0A]' : 'bg-gray-300'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-md transition-all ${isClanEnabled ? 'right-1' : 'left-1'}`}></div>
              </div>
            </div>
          </section>

          <div className="pt-4">
            <button 
              onClick={onLogout}
              className="w-full py-5 flex items-center justify-center bg-white/5 text-gray-500 rounded-[28px] font-black uppercase tracking-widest text-sm border border-[var(--border-color)] hover:text-red-500 transition-colors group active:scale-95"
            >
              <LogOut size={18} className="mr-3 group-hover:scale-110 transition-transform" /> Resetuj Dane
            </button>
          </div>
        </div>
      )}

      <div className="p-8 space-y-10 animate-in fade-in duration-700 pb-32">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-4xl font-black leading-tight">Mój <span className="text-[#30D158]">Profil</span></h2>
            <p className="text-[var(--text-muted)] mt-2 font-medium">Zarządzaj ustawieniami</p>
          </div>
          <button onClick={() => setIsSettingsOpen(true)} className="w-12 h-12 rounded-2xl bg-[var(--card-bg)] border border-[var(--border-color)] flex items-center justify-center hover:scale-105 transition-transform shadow-lg active:scale-90"><Settings size={24} /></button>
        </div>

        <section className="flex flex-col items-center space-y-6">
          <div className="relative group">
            <div onClick={() => fileInputRef.current?.click()} className="w-32 h-32 rounded-[40px] bg-[var(--card-bg)] border-2 border-[var(--border-color)] overflow-hidden flex items-center justify-center cursor-pointer relative shadow-2xl transition-transform hover:scale-105 active:scale-95">
              {profileImage ? <img src={profileImage} alt="Profile" className="w-full h-full object-cover" /> : <User size={48} className="text-gray-400" />}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><Camera size={24} className="text-white" /></div>
            </div>
            <button onClick={() => fileInputRef.current?.click()} className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#FF9F0A] rounded-2xl flex items-center justify-center text-black shadow-lg border-4 border-[var(--app-bg)] transition-transform hover:scale-110"><Plus size={20} strokeWidth={3} /></button>
            <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
          </div>

          <div className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2">
              {isEditingName ? (
                <input autoFocus className="bg-transparent border-b border-[#FF9F0A] text-2xl font-black text-center focus:outline-none" value={userName} onChange={(e) => setUserName(e.target.value)} onBlur={() => setIsEditingName(false)} onKeyDown={(e) => e.key === 'Enter' && setIsEditingName(false)} />
              ) : (
                <><h3 className="text-2xl font-black">{userName}</h3><Edit2 size={14} className="text-gray-400 cursor-pointer hover:text-[#FF9F0A]" onClick={() => setIsEditingName(true)} /></>
              )}
            </div>
          </div>
        </section>

        <section className="bg-[var(--card-bg)] p-6 rounded-[32px] border border-[var(--border-color)] space-y-4 shadow-sm relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-5 text-[#FF9F0A] rotate-12">
            <Sparkles size={100} />
          </div>
          <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest px-1">Twoje statystyki</h4>
          <div className="flex justify-around py-2">
            <div className="text-center">
              <p className="text-xl font-black text-[#FF9F0A]">{streak}d</p>
              <p className="text-[9px] font-black uppercase text-gray-500">Seria</p>
            </div>
            <div className="w-px h-8 bg-white/5 my-auto" />
            <div className="text-center">
              <p className="text-xl font-black">12</p>
              <p className="text-[9px] font-black uppercase text-gray-500">Wydarzenia</p>
            </div>
            <div className="w-px h-8 bg-white/5 my-auto" />
            <div className="text-center">
              <p className="text-xl font-black">8.4k</p>
              <p className="text-[9px] font-black uppercase text-gray-500">Punkty</p>
            </div>
          </div>
        </section>

        <div className="text-center pt-8"><p className="text-[10px] text-gray-400 font-black uppercase tracking-[0.4em]">TrackAI v1.4.0</p></div>
      </div>
    </div>
  );
};

export default MeTab;
