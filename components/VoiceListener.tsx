import React, { useEffect, useState, useRef } from 'react';
import { VOICE_TRIGGER_PHRASE } from '../constants';

interface VoiceListenerProps {
  onTrigger: () => void;
  isListening: boolean;
}

// Augment window for SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const VoiceListener: React.FC<VoiceListenerProps> = ({ onTrigger, isListening }) => {
  const [supported, setSupported] = useState(false);
  const [active, setActive] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      setSupported(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            const transcript = event.results[i][0].transcript.trim().toLowerCase();
            console.log("Heard:", transcript);
            if (transcript.includes(VOICE_TRIGGER_PHRASE)) {
              onTrigger();
            }
          }
        }
      };

      recognition.onend = () => {
        if (active) {
          recognition.start(); // Restart if it stops unexpectedly while supposed to be active
        }
      };

      recognitionRef.current = recognition;
    }
  }, [onTrigger, active]);

  useEffect(() => {
    if (!supported || !recognitionRef.current) return;

    if (isListening) {
      try {
        recognitionRef.current.start();
        setActive(true);
      } catch (e) {
        // Already started
      }
    } else {
      recognitionRef.current.stop();
      setActive(false);
    }
  }, [isListening, supported]);

  if (!supported) return null;

  return (
    <div className={`fixed top-4 right-4 px-3 py-1 rounded-full text-xs font-bold border ${isListening ? 'bg-green-900/50 border-green-500 text-green-400' : 'bg-red-900/50 border-red-500 text-red-400'}`}>
      MIC: {isListening ? 'ON' : 'OFF'}
    </div>
  );
};

export default VoiceListener;