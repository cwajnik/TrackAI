
import React from 'react';
import { Flame, User } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Habit, Goal } from '../types';

interface HomeTabProps {
  habits: Habit[];
  goals: Goal[];
  profileImage: string | null;
  userName: string;
  streak: number;
  waterCount: number;
  setWaterCount: (count: number) => void;
  incrementWater: () => void;
  onProfileClick: () => void;
}

const HomeTab: React.FC<HomeTabProps> = ({ 
  habits, 
  goals,
  profileImage, 
  userName, 
  streak, 
  onProfileClick 
}) => {
  const today = new Date();
  const todayStr = today.toISOString().split('T')[0];
  
  const completedHabits = habits.filter(h => h.completedDays.includes(todayStr)).length;
  const totalHabits = habits.length || 1;
  const completedGoals = goals.filter(g => g.isCompleted).length;
  const totalGoals = goals.length || 1;

  const habitsData = [
    { value: completedHabits },
    { value: Math.max(0, totalHabits - completedHabits) }
  ];

  const goalsData = [
    { value: completedGoals },
    { value: Math.max(0, totalGoals - completedGoals) }
  ];

  const CHART_COLORS = ['#FF9F0A', 'rgba(255, 255, 255, 0.05)'];

  // Weekly Progress Logic
  const getWeeklyDays = () => {
    const days = [];
    const curr = new Date();
    // Start from Sunday
    const first = curr.getDate() - curr.getDay();
    
    for (let i = 0; i < 7; i++) {
      const d = new Date(curr.setDate(first + i));
      days.push({
        dateStr: d.toISOString().split('T')[0],
        dayLabel: ['S', 'M', 'T', 'W', 'T', 'F', 'S'][i],
        dayNum: d.getDate()
      });
    }
    return days;
  };

  const isDayFullyCompleted = (dateStr: string) => {
    if (habits.length === 0) return false;
    return habits.every(h => h.completedDays.includes(dateStr));
  };

  const weeklyDays = getWeeklyDays();

  return (
    <div className="p-8 pt-6 space-y-6 animate-in fade-in duration-700">
      {/* Header with Streak Pill */}
      <div className="flex items-center justify-between">
        <div 
          onClick={onProfileClick}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex items-center justify-center shadow-sm group-hover:bg-white/10 transition-colors">
            {profileImage ? (
              <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User size={18} className="text-[#9AA0A6]" />
            )}
          </div>
          <span className="font-bold text-base text-white tracking-tight">{userName}</span>
        </div>

        {/* Streak Pill - Top Right */}
        <div className="bg-black border border-white/10 rounded-full px-3 py-1.5 flex items-center gap-1.5 shadow-xl">
          <Flame size={14} className="text-[#FF9F0A]" fill="#FF9F0A" />
          <span className="text-sm font-black text-white">{streak}</span>
        </div>
      </div>

      {/* Minimalist Weekly Progress Dots */}
      <section className="px-1 py-2">
        <div className="flex justify-between items-center">
          {weeklyDays.map((day, idx) => {
            const isFuture = day.dateStr > todayStr;
            const isToday = day.dateStr === todayStr;
            const allDone = isDayFullyCompleted(day.dateStr);
            
            let statusColor = "border-white/10 text-gray-500";
            if (!isFuture) {
              statusColor = allDone 
                ? "border-[#30D158] text-[#30D158]" 
                : "border-[#FF453A] text-[#FF453A]";
            }

            return (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500 ${statusColor} ${isToday ? 'border-2' : ''}`}>
                  <span className={`text-[10px] font-black ${isToday ? 'scale-110 text-white' : ''}`}>{day.dayLabel}</span>
                </div>
                <span className={`text-[10px] font-black ${isToday ? 'text-white' : 'text-gray-600'}`}>
                  {day.dayNum}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Progress Charts Section */}
      <section className="grid grid-cols-2 gap-4">
        {/* Daily Tasks Chart */}
        <div className="bg-[#1C1F26] p-5 rounded-[32px] border border-white/5 flex flex-col items-center justify-center space-y-3 shadow-lg relative overflow-hidden group">
          <div className="h-20 w-20 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={habitsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={28}
                  outerRadius={36}
                  startAngle={90}
                  endAngle={450}
                  paddingAngle={0}
                  dataKey="value"
                  stroke="none"
                >
                  {habitsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-black">{Math.round((completedHabits / totalHabits) * 100)}%</span>
            </div>
          </div>
          <div className="text-center">
            <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Zadania dziś</p>
            <p className="text-[11px] font-bold text-white mt-0.5">{completedHabits}/{totalHabits}</p>
          </div>
        </div>

        {/* Goals Progress Chart */}
        <div className="bg-[#1C1F26] p-5 rounded-[32px] border border-white/5 flex flex-col items-center justify-center space-y-3 shadow-lg relative overflow-hidden group">
          <div className="h-20 w-20 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={goalsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={28}
                  outerRadius={36}
                  startAngle={90}
                  endAngle={450}
                  paddingAngle={0}
                  dataKey="value"
                  stroke="none"
                >
                  {goalsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-black">{Math.round((completedGoals / totalGoals) * 100)}%</span>
            </div>
          </div>
          <div className="text-center">
            <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Postęp celów</p>
            <p className="text-[11px] font-bold text-white mt-0.5">{completedGoals}/{totalGoals}</p>
          </div>
        </div>
      </section>

      {/* Motivational Quote */}
      <div className="flex-1 flex flex-col items-center justify-center py-4 opacity-30 text-center space-y-1">
        <p className="text-[10px] font-black uppercase tracking-[0.2em]">Dyscyplina to klucz</p>
        <p className="text-[9px] font-medium max-w-[180px]">Małe kroki każdego dnia prowadzą do wielkich zmian.</p>
      </div>
    </div>
  );
};

export default HomeTab;
