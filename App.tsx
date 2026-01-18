import React, { useState } from 'react';
import { UserProfile, AppRoute } from './types';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import VoiceListener from './components/VoiceListener';
import { useLocation } from './hooks/useLocation';

function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.AUTH);
  const [sosTriggered, setSosTriggered] = useState(false);
  const { location } = useLocation();

  const handleLoginSuccess = (userData: UserProfile) => {
    setUser(userData);
    setCurrentRoute(AppRoute.DASHBOARD);
  };

  const handleVoiceTrigger = () => {
    if (user && !sosTriggered) {
      console.log("VOICE TRIGGER ACTIVATED");
      setSosTriggered(true);
      // Optional: Navigate to dashboard immediately if not there
      setCurrentRoute(AppRoute.DASHBOARD);
    }
  };

  if (!user) {
    return <Auth onSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="h-screen w-screen bg-slate-900 text-slate-50 flex flex-col overflow-hidden">
      <VoiceListener onTrigger={handleVoiceTrigger} isListening={!!user} />

      <main className="flex-grow overflow-hidden relative">
        {currentRoute === AppRoute.DASHBOARD && (
          <Dashboard 
            location={location} 
            sosTriggered={sosTriggered} 
            setSosTriggered={setSosTriggered}
          />
        )}
        {currentRoute === AppRoute.SETTINGS && (
          <Settings user={user} onLogout={() => setUser(null)} />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="h-20 bg-slate-900 border-t border-slate-800 flex justify-around items-center z-[1000] pb-2">
        <button 
          onClick={() => setCurrentRoute(AppRoute.DASHBOARD)}
          className={`flex flex-col items-center p-2 ${currentRoute === AppRoute.DASHBOARD ? 'text-orange-500' : 'text-slate-500'}`}
        >
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
          <span className="text-[10px] font-bold uppercase tracking-wide">Home</span>
        </button>

        <button 
          onClick={() => setSosTriggered(true)}
          className="relative top-[-24px] bg-slate-800 rounded-full p-2 border-4 border-slate-900"
        >
          <div className="w-14 h-14 bg-orange-600 rounded-full flex items-center justify-center shadow-lg shadow-orange-900/50">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
        </button>

        <button 
          onClick={() => setCurrentRoute(AppRoute.SETTINGS)}
          className={`flex flex-col items-center p-2 ${currentRoute === AppRoute.SETTINGS ? 'text-orange-500' : 'text-slate-500'}`}
        >
          <svg className="w-6 h-6 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          <span className="text-[10px] font-bold uppercase tracking-wide">Config</span>
        </button>
      </nav>
    </div>
  );
}

export default App;