import React, { useState, useEffect } from 'react';
import Map from './Map';
import { Location } from '../types';
import { triggerEmergency } from '../services/mockBackend';
import { getSafetyAdvice } from '../services/geminiService';

interface DashboardProps {
  location: Location | null;
  sosTriggered: boolean;
  setSosTriggered: (val: boolean) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ location, sosTriggered, setSosTriggered }) => {
  const [countdown, setCountdown] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState("System Normal");
  const [showAi, setShowAi] = useState(false);
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);

  useEffect(() => {
    if (sosTriggered) {
      setCountdown(5);
    }
  }, [sosTriggered]);

  useEffect(() => {
    if (countdown === null) return;

    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      // Countdown finished, actually trigger
      setStatusMessage("TRANSMITTING EMERGENCY SIGNAL...");
      setCountdown(null);
      
      // Haptic Feedback: Long vibration for trigger confirmed
      if (navigator.vibrate) {
        navigator.vibrate([500, 200, 500]); 
      }

      if (location) {
        triggerEmergency(location).then(() => {
            setStatusMessage("HELP IS ON THE WAY. LOCATION SHARED.");
        });
      }
    }
  }, [countdown, location]);

  const handleSosClick = () => {
    // Haptic Feedback: Short buzz on button press
    if (navigator.vibrate) {
      navigator.vibrate(100);
    }

    if (sosTriggered) {
      setSosTriggered(false);
      setCountdown(null);
      setStatusMessage("System Normal");
    } else {
      setSosTriggered(true);
    }
  };

  const handleShareLink = () => {
    const link = `https://aeroabantu.app/track/${Math.random().toString(36).substr(2, 9)}`;
    navigator.clipboard.writeText(link);
    alert(`Tracking Link Copied: ${link}`);
  };

  const handleAskAi = async () => {
    if(!aiQuery.trim()) return;
    setLoadingAi(true);
    const response = await getSafetyAdvice(aiQuery);
    setAiResponse(response);
    setLoadingAi(false);
  };

  return (
    <div className="relative h-full flex flex-col">
      {/* Map Background */}
      <div className="flex-grow relative z-0">
        <Map location={location} />
        {/* Overlay Gradient */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-slate-900 to-transparent pointer-events-none z-[400]" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none z-[400]" />
      </div>

      {/* Foreground Content - Absolute Positioning for Overlay effect */}
      <div className="absolute inset-0 z-[500] flex flex-col justify-between pointer-events-none">
        {/* Header */}
        <div className="p-6 flex justify-between items-start pointer-events-auto">
           <div className="bg-slate-900/80 backdrop-blur rounded-lg p-3 border border-slate-700">
             <h2 className="text-xs font-bold text-slate-400 uppercase">Current Status</h2>
             <p className={`font-brand font-bold ${sosTriggered ? 'text-red-500 animate-pulse' : 'text-green-500'}`}>
               {statusMessage}
             </p>
           </div>
           
           <button 
             onClick={() => setShowAi(true)}
             className="bg-blue-600/90 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
           >
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
           </button>
        </div>

        {/* Bottom Controls */}
        <div className="p-6 flex flex-col items-center pointer-events-auto pb-24">
          
          {/* SOS Button */}
          <button
            onClick={handleSosClick}
            className={`
              w-32 h-32 rounded-full border-4 shadow-2xl flex flex-col items-center justify-center transition-all duration-300
              ${sosTriggered 
                ? 'bg-red-600 border-red-400 animate-pulse-emergency scale-110' 
                : 'bg-orange-600 border-orange-400 hover:scale-105 active:scale-95'
              }
            `}
          >
             {countdown !== null ? (
               <span className="text-4xl font-black text-white">{countdown}</span>
             ) : (
               <>
                 <span className="text-3xl font-black font-brand text-white">{sosTriggered ? 'CANCEL' : 'SOS'}</span>
                 {!sosTriggered && <span className="text-[10px] text-orange-200 mt-1 uppercase font-bold">Press & Hold</span>}
               </>
             )}
          </button>

          {/* Share Circle */}
          <button 
            onClick={handleShareLink}
            className="mt-6 bg-slate-800/90 backdrop-blur text-white px-6 py-3 rounded-full font-bold flex items-center space-x-2 border border-slate-700 hover:bg-slate-700"
          >
            <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
            <span>Share Circle Link</span>
          </button>
        </div>
      </div>

      {/* AI Safety Assistant Modal */}
      {showAi && (
        <div className="absolute inset-0 z-[1000] bg-slate-900/95 backdrop-blur flex flex-col p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-brand font-bold text-white">Emergency Assistant</h3>
            <button onClick={() => setShowAi(false)} className="text-slate-400 hover:text-white">Close</button>
          </div>
          
          <div className="flex-grow overflow-y-auto mb-4 space-y-4">
             {aiResponse ? (
               <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 text-slate-200 text-sm whitespace-pre-line">
                 {aiResponse}
               </div>
             ) : (
               <div className="text-center text-slate-500 mt-10">
                 Ask for advice on first aid, fire safety, or navigation.
               </div>
             )}
          </div>

          <div className="flex space-x-2">
            <input 
              type="text" 
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder="E.g., 'What to do for a snake bite?'"
              className="flex-grow bg-slate-800 text-white rounded-lg px-4 py-3 border border-slate-700 focus:border-orange-500 outline-none"
            />
            <button 
              onClick={handleAskAi}
              disabled={loadingAi}
              className="bg-orange-600 text-white px-4 py-3 rounded-lg font-bold"
            >
              {loadingAi ? '...' : 'Ask'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;