
import React, { useState, useMemo, useEffect } from 'react';
import { Home, TrendingUp, Bitcoin, User, Users } from 'lucide-react';
import { TabType, Habit, Goal, Transaction, Clan, Investment, CalendarEvent, FinancialGoal } from './types';
import HomeTab from './components/HomeTab';
import ProgressTab from './components/ProgressTab';
import FinanceTab from './components/FinanceTab';
import MeTab from './components/MeTab';
import FriendsTab from './components/FriendsTab';

const STORAGE_KEYS = {
  HABITS: 'trackai_habits_v2',
  GOALS: 'trackai_goals_v2',
  TRANSACTIONS: 'trackai_finance_v2',
  INVESTMENTS: 'trackai_investments_v2',
  CLANS: 'trackai_clans_v2',
  USER_NAME: 'trackai_username_v2',
  PROFILE_IMAGE: 'trackai_profile_img_v2',
  WATER_COUNT: 'trackai_water_v2',
  THEME: 'trackai_theme_v2',
  CURRENT_USER: 'trackai_current_user_v2',
  CLAN_ENABLED: 'trackai_clan_enabled_v2',
  CALENDAR_EVENTS: 'trackai_events_v2',
  FINANCIAL_GOAL: 'trackai_fin_goal_v2'
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const todayStr = new Date().toISOString().split('T')[0];

  const getStored = <T,>(key: string, fallback: T): T => {
    const saved = localStorage.getItem(key);
    if (!saved) return fallback;
    try { return JSON.parse(saved); } catch { return fallback; }
  };

  const [habits, setHabits] = useState<Habit[]>(() => getStored(STORAGE_KEYS.HABITS, [
    { id: '1', name: 'Medytacja', icon: '🧘', completedDays: [] },
    { id: '2', name: 'Czytanie 30 min', icon: '📚', completedDays: [] }
  ]));

  const [goals, setGoals] = useState<Goal[]>(() => getStored(STORAGE_KEYS.GOALS, [
    { id: '1', title: 'Przebiec maraton', category: 'fitness', isCompleted: false },
  ]));

  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>(() => getStored(STORAGE_KEYS.CALENDAR_EVENTS, []));
  const [transactions, setTransactions] = useState<Transaction[]>(() => getStored(STORAGE_KEYS.TRANSACTIONS, []));
  const [investments, setInvestments] = useState<Investment[]>(() => getStored(STORAGE_KEYS.INVESTMENTS, []));
  const [clans, setClans] = useState<Clan[]>(() => getStored(STORAGE_KEYS.CLANS, []));
  const [userName, setUserName] = useState<string>(() => getStored(STORAGE_KEYS.USER_NAME, 'Kamil'));
  const [profileImage, setProfileImage] = useState<string | null>(() => getStored(STORAGE_KEYS.PROFILE_IMAGE, null));
  const [waterCount, setWaterCount] = useState<number>(() => getStored(STORAGE_KEYS.WATER_COUNT, 0));
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => getStored(STORAGE_KEYS.THEME, true));
  const [isClanEnabled, setIsClanEnabled] = useState<boolean>(() => getStored(STORAGE_KEYS.CLAN_ENABLED, false));
  const [financialGoal, setFinancialGoal] = useState<FinancialGoal | null>(() => getStored(STORAGE_KEYS.FINANCIAL_GOAL, null));

  const currentStreak = useMemo(() => {
    if (habits.length === 0) return 0;
    const getFullCompletionDates = () => {
      const dateCompletionCounts: Record<string, number> = {};
      habits.forEach(habit => {
        habit.completedDays.forEach(date => {
          dateCompletionCounts[date] = (dateCompletionCounts[date] || 0) + 1;
        });
      });
      return Object.keys(dateCompletionCounts).filter(date => dateCompletionCounts[date] === habits.length);
    };
    const completedDates = getFullCompletionDates();
    if (completedDates.length === 0) return 0;
    const sortedDates = completedDates.sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    let streak = 0;
    const today = new Date().toISOString().split('T')[0];
    const isTodayCompleted = sortedDates.includes(today);
    const yesterdayDate = new Date();
    yesterdayDate.setDate(yesterdayDate.getDate() - 1);
    const yesterday = yesterdayDate.toISOString().split('T')[0];
    const isYesterdayCompleted = sortedDates.includes(yesterday);
    if (!isTodayCompleted && !isYesterdayCompleted) return 0;
    let currentCheck = isTodayCompleted ? new Date() : yesterdayDate;
    while (true) {
      const dateStr = currentCheck.toISOString().split('T')[0];
      if (sortedDates.includes(dateStr)) {
        streak++;
        currentCheck.setDate(currentCheck.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }, [habits]);

  useEffect(() => {
    if (!isClanEnabled && activeTab === 'friends') {
      setActiveTab('home');
    }
  }, [isClanEnabled, activeTab]);

  const userNetWorth = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const expense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    const cash = income - expense;
    const invested = investments.reduce((acc, curr) => acc + (curr.amount || 0), 0);
    return cash + invested;
  }, [transactions, investments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.HABITS, JSON.stringify(habits));
    localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    localStorage.setItem(STORAGE_KEYS.INVESTMENTS, JSON.stringify(investments));
    localStorage.setItem(STORAGE_KEYS.CLANS, JSON.stringify(clans));
    localStorage.setItem(STORAGE_KEYS.USER_NAME, JSON.stringify(userName));
    if (profileImage) localStorage.setItem(STORAGE_KEYS.PROFILE_IMAGE, JSON.stringify(profileImage));
    localStorage.setItem(STORAGE_KEYS.WATER_COUNT, JSON.stringify(waterCount));
    localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(isDarkMode));
    localStorage.setItem(STORAGE_KEYS.CLAN_ENABLED, JSON.stringify(isClanEnabled));
    localStorage.setItem(STORAGE_KEYS.CALENDAR_EVENTS, JSON.stringify(calendarEvents));
    localStorage.setItem(STORAGE_KEYS.FINANCIAL_GOAL, JSON.stringify(financialGoal));
  }, [habits, goals, transactions, investments, clans, userName, profileImage, waterCount, isDarkMode, isClanEnabled, calendarEvents, financialGoal]);

  const toggleHabit = (id: string) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === id) {
        const isCompleted = habit.completedDays.includes(todayStr);
        const newDays = isCompleted ? habit.completedDays.filter(d => d !== todayStr) : [...habit.completedDays, todayStr];
        return { ...habit, completedDays: newDays };
      }
      return habit;
    }));
  };

  const handleAddTransaction = (tx: Transaction) => {
    setTransactions(prev => [tx, ...prev]);
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto overflow-hidden relative bg-[var(--app-bg)] text-[var(--text-main)]">
      <header className="sticky top-0 z-[60] bg-[var(--app-bg)]/80 backdrop-blur-xl border-b border-[var(--border-color)] py-4 flex justify-center items-center">
        <div className="flex items-center gap-2">
          <TrendingUp size={20} className="text-[#EDEDED]" strokeWidth={3} />
          <span className="text-lg font-black tracking-tighter text-[#EDEDED] uppercase">Track AI</span>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto pb-28 scrollbar-hide">
        {activeTab === 'home' && <HomeTab habits={habits} goals={goals} profileImage={profileImage} userName={userName} streak={currentStreak} waterCount={waterCount} setWaterCount={setWaterCount} incrementWater={() => setWaterCount(v => v + 1)} onProfileClick={() => setActiveTab('me')} />}
        {activeTab === 'progress' && (
          <ProgressTab 
            habits={habits} 
            goals={goals} 
            calendarEvents={calendarEvents}
            setCalendarEvents={setCalendarEvents}
            streak={currentStreak} 
            onToggleHabit={toggleHabit} 
            onAddHabit={(n, i) => setHabits(p => [...p, { id: Math.random().toString(), name: n, icon: i, completedDays: [] }])} 
            onRemoveHabit={(id) => setHabits(p => p.filter(h => h.id !== id))} 
            onAddGoal={(t) => setGoals(p => [...p, { id: Math.random().toString(), title: t, category: 'personal', isCompleted: false }])} 
            onRemoveGoal={(id) => setGoals(p => p.filter(g => g.id !== id))} 
            onUpdateGoal={(id) => setGoals(p => p.map(g => g.id === id ? { ...g, isCompleted: !g.isCompleted } : g))} 
          />
        )}
        {activeTab === 'finance' && (
          <FinanceTab 
            transactions={transactions} 
            investments={investments} 
            setInvestments={setInvestments}
            onAddTransaction={handleAddTransaction}
            financialGoal={financialGoal}
            onSetFinancialGoal={setFinancialGoal}
          />
        )}
        {activeTab === 'friends' && isClanEnabled && <FriendsTab userName={userName} clans={clans} setClans={setClans} userNetWorth={userNetWorth} userStreak={currentStreak} />}
        {activeTab === 'me' && <MeTab profileImage={profileImage} setProfileImage={setProfileImage} userName={userName} setUserName={setUserName} streak={currentStreak} isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} isClanEnabled={isClanEnabled} setIsClanEnabled={setIsClanEnabled} onLogout={() => {}} />}
      </main>

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-[var(--nav-bg)] backdrop-blur-xl border-t border-[var(--border-color)] flex justify-around items-center py-6 px-4 z-50">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center transition-all ${activeTab === 'home' ? 'text-[#FF9F0A]' : 'text-[#9AA0A6]'}`}>
          <Home size={24} strokeWidth={activeTab === 'home' ? 3 : 2} />
          <span className="text-[10px] mt-1 font-black uppercase tracking-widest">Home</span>
        </button>
        <button onClick={() => setActiveTab('progress')} className={`flex flex-col items-center transition-all ${activeTab === 'progress' ? 'text-[#FF9F0A]' : 'text-[#9AA0A6]'}`}>
          <TrendingUp size={24} strokeWidth={activeTab === 'progress' ? 3 : 2} />
          <span className="text-[10px] mt-1 font-black uppercase tracking-widest">Progress</span>
        </button>
        <button onClick={() => setActiveTab('finance')} className={`flex flex-col items-center transition-all ${activeTab === 'finance' ? 'text-[#FF9F0A]' : 'text-[#9AA0A6]'}`}>
          <Bitcoin size={24} strokeWidth={activeTab === 'finance' ? 3 : 2} />
          <span className="text-[10px] mt-1 font-black uppercase tracking-widest">Finance</span>
        </button>
        {isClanEnabled && (
          <button onClick={() => setActiveTab('friends')} className={`flex flex-col items-center transition-all ${activeTab === 'friends' ? 'text-[#FF9F0A]' : 'text-[#9AA0A6]'}`}>
            <Users size={24} strokeWidth={activeTab === 'friends' ? 3 : 2} />
            <span className="text-[10px] mt-1 font-black uppercase tracking-widest">Clans</span>
          </button>
        )}
        <button onClick={() => setActiveTab('me')} className={`flex flex-col items-center transition-all ${activeTab === 'me' ? 'text-[#FF9F0A]' : 'text-[#9AA0A6]'}`}>
          <User size={24} strokeWidth={activeTab === 'me' ? 3 : 2} />
          <span className="text-[10px] mt-1 font-black uppercase tracking-widest">Profil</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
