import { useState } from 'react';
import { Phone, PhoneOff, Mic, MicOff, X, ChevronUp, Loader2 } from 'lucide-react';
import { useVapi } from '../../hooks/useVapi';
import { cn, formatDuration } from '../../lib/utils';

export default function VapiCallWidget() {
  const {
    callStatus,
    isMuted,
    transcript,
    callDuration,
    error,
    startCall,
    endCall,
    toggleMute,
    isConnected,
    isIdle,
  } = useVapi();

  const [expanded, setExpanded] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleStartCall = () => {
    if (!phoneNumber.trim()) {
      startCall(null); // browser-to-assistant call (no phone number)
    } else {
      startCall(phoneNumber.trim());
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Expanded panel */}
      {expanded && (
        <div className="w-80 rounded-xl border border-border-primary bg-bg-secondary shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border-primary bg-bg-tertiary/50">
            <span className="text-sm font-semibold text-text-primary">AI Call Assistant</span>
            <button
              onClick={() => setExpanded(false)}
              className="text-text-secondary hover:text-text-primary transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3">
            {/* Status */}
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  'w-2 h-2 rounded-full',
                  isIdle && 'bg-text-secondary',
                  callStatus === 'connecting' && 'bg-accent-yellow animate-pulse',
                  isConnected && 'bg-accent-green animate-pulse',
                  callStatus === 'ending' && 'bg-accent-orange animate-pulse'
                )}
              />
              <span className="text-xs text-text-secondary capitalize">
                {callStatus === 'idle' && 'Ready'}
                {callStatus === 'connecting' && 'Connecting...'}
                {callStatus === 'active' && `Active — ${formatDuration(callDuration)}`}
                {callStatus === 'ending' && 'Ending call...'}
              </span>
            </div>

            {/* Error */}
            {error && (
              <div className="text-xs text-accent-red bg-accent-red/10 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            {/* Phone input (only when idle) */}
            {isIdle && (
              <div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Phone number (optional for test)"
                  className="w-full rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
                />
                <p className="text-xs text-text-tertiary mt-1">
                  Leave empty for a browser test call
                </p>
              </div>
            )}

            {/* Live transcript */}
            {transcript.length > 0 && (
              <div className="max-h-40 overflow-y-auto space-y-1.5 rounded-lg bg-bg-tertiary/50 p-2">
                {transcript.map((t, i) => (
                  <div key={i} className="text-xs">
                    <span
                      className={cn(
                        'font-semibold',
                        t.role === 'assistant' ? 'text-accent-blue' : 'text-accent-green'
                      )}
                    >
                      {t.role === 'assistant' ? 'AI' : 'User'}:
                    </span>{' '}
                    <span className="text-text-secondary">{t.text}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Controls */}
            <div className="flex items-center justify-center gap-3 pt-1">
              {isIdle ? (
                <button
                  onClick={handleStartCall}
                  className="flex items-center gap-2 rounded-full bg-accent-green hover:bg-accent-green/80 text-white px-5 py-2.5 text-sm font-medium transition-colors"
                >
                  <Phone size={16} />
                  Start Call
                </button>
              ) : (
                <>
                  <button
                    onClick={toggleMute}
                    className={cn(
                      'rounded-full p-2.5 transition-colors',
                      isMuted
                        ? 'bg-accent-red/15 text-accent-red hover:bg-accent-red/25'
                        : 'bg-bg-tertiary text-text-secondary hover:bg-bg-hover'
                    )}
                    title={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <MicOff size={18} /> : <Mic size={18} />}
                  </button>
                  <button
                    onClick={endCall}
                    disabled={callStatus === 'ending'}
                    className="flex items-center gap-2 rounded-full bg-accent-red hover:bg-accent-red/80 text-white px-5 py-2.5 text-sm font-medium transition-colors disabled:opacity-50"
                  >
                    <PhoneOff size={16} />
                    End Call
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating action button */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={cn(
          'flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-all duration-200',
          isConnected
            ? 'bg-accent-green text-white animate-pulse'
            : callStatus === 'connecting'
            ? 'bg-accent-yellow text-white'
            : 'bg-accent-blue hover:bg-accent-blue/80 text-white'
        )}
      >
        {callStatus === 'connecting' ? (
          <Loader2 size={24} className="animate-spin" />
        ) : isConnected ? (
          <Phone size={24} />
        ) : expanded ? (
          <ChevronUp size={24} />
        ) : (
          <Phone size={24} />
        )}
      </button>
    </div>
  );
}
