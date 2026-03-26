import { useState, useEffect, useRef, useCallback } from 'react';
import Vapi from '@vapi-ai/web';

const VAPI_PUBLIC_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY;
const VAPI_ASSISTANT_ID = import.meta.env.VITE_VAPI_ASSISTANT_ID;

export function useVapi() {
  const vapiRef = useRef(null);
  const [callStatus, setCallStatus] = useState('idle'); // idle | connecting | active | ending
  const [isMuted, setIsMuted] = useState(false);
  const [transcript, setTranscript] = useState([]);
  const [callDuration, setCallDuration] = useState(0);
  const [error, setError] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!VAPI_PUBLIC_KEY) {
      console.warn('VITE_VAPI_PUBLIC_KEY is not set');
      return;
    }

    const vapi = new Vapi(VAPI_PUBLIC_KEY);
    vapiRef.current = vapi;

    vapi.on('call-start', () => {
      setCallStatus('active');
      setError(null);
      setCallDuration(0);
      timerRef.current = setInterval(() => {
        setCallDuration((d) => d + 1);
      }, 1000);
    });

    vapi.on('call-end', () => {
      setCallStatus('idle');
      setIsMuted(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    });

    vapi.on('message', (msg) => {
      if (msg.type === 'transcript' && msg.transcriptType === 'final') {
        setTranscript((prev) => [
          ...prev,
          { role: msg.role, text: msg.transcript, timestamp: Date.now() },
        ]);
      }
    });

    vapi.on('error', (err) => {
      console.error('VAPI error:', err);
      setError(err?.message || 'An error occurred');
      setCallStatus('idle');
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    });

    return () => {
      vapi.stop();
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const startCall = useCallback(async (phoneNumber, assistantOverrides = {}) => {
    if (!vapiRef.current) {
      setError('VAPI not initialized — check VITE_VAPI_PUBLIC_KEY');
      return;
    }

    setCallStatus('connecting');
    setTranscript([]);
    setError(null);

    try {
      await vapiRef.current.start(assistantOverrides.assistantId || VAPI_ASSISTANT_ID, {
        ...assistantOverrides,
        ...(phoneNumber && {
          customer: { number: phoneNumber },
        }),
      });
    } catch (err) {
      console.error('Failed to start call:', err);
      setError(err?.message || 'Failed to start call');
      setCallStatus('idle');
    }
  }, []);

  const endCall = useCallback(() => {
    if (vapiRef.current) {
      setCallStatus('ending');
      vapiRef.current.stop();
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (vapiRef.current) {
      const newMuted = !isMuted;
      vapiRef.current.setMuted(newMuted);
      setIsMuted(newMuted);
    }
  }, [isMuted]);

  return {
    callStatus,
    isMuted,
    transcript,
    callDuration,
    error,
    startCall,
    endCall,
    toggleMute,
    isConnected: callStatus === 'active',
    isIdle: callStatus === 'idle',
  };
}
