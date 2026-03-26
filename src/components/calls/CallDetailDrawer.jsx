import { useEffect, useRef, useState } from 'react';
import { X, Phone, Clock, DollarSign, Truck, Hash, MapPin, Users } from 'lucide-react';
import { formatDate, formatDuration, formatCurrency, formatPhone } from '../../lib/utils';
import { CALL_OUTCOMES } from '../../lib/constants';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const OUTCOME_VARIANT_MAP = {
  interested: 'success',
  not_interested: 'default',
  callback_requested: 'info',
  dnc_requested: 'danger',
  voicemail_left: 'warning',
  no_answer: 'yellow',
  wrong_number: 'default',
};

function getScoreColor(score) {
  if (score >= 8) return 'bg-accent-red';
  if (score >= 6) return 'bg-accent-orange';
  if (score >= 4) return 'bg-accent-yellow';
  return 'bg-text-tertiary';
}

function parseTranscript(transcript) {
  if (!transcript) return [];
  return transcript.split('\n').filter(Boolean).map((line, i) => {
    const isAI = line.startsWith('AI:');
    const isHuman = line.startsWith('Human:');
    return {
      id: i,
      text: line,
      type: isAI ? 'ai' : isHuman ? 'human' : 'system',
    };
  });
}

export default function CallDetailDrawer({ call, open, onClose }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);

  useEffect(() => {
    function handleEscape(e) {
      if (e.key === 'Escape') onClose();
    }
    if (open) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setPlaybackRate(1);
  }, [call]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const changeSpeed = (rate) => {
    setPlaybackRate(rate);
    if (audioRef.current) {
      audioRef.current.playbackRate = rate;
    }
  };

  if (!open || !call) return null;

  const outcome = CALL_OUTCOMES[call.outcome];
  const transcriptLines = parseTranscript(call.transcript);

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div
        className="drawer-overlay absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="drawer-panel absolute right-0 top-0 bottom-0 w-full max-w-xl overflow-y-auto border-l border-border-primary bg-bg-primary shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border-primary bg-bg-primary/95 backdrop-blur-sm px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-blue/15">
              <Phone size={18} className="text-accent-blue" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-text-primary">
                {formatPhone(call.customer_phone)}
              </h2>
              {call.customer_name && (
                <p className="text-sm text-text-secondary">{call.customer_name}</p>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-text-tertiary hover:bg-bg-tertiary hover:text-text-primary transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-4">
            <MetaItem icon={<Clock size={14} />} label="Date" value={formatDate(call.created_at)} />
            <MetaItem icon={<Clock size={14} />} label="Duration" value={formatDuration(call.duration_seconds)} />
            <MetaItem
              icon={<Phone size={14} />}
              label="Campaign"
              value={call.campaigns?.name || '\u2014'}
            />
            <div className="rounded-lg border border-border-primary bg-bg-secondary p-3">
              <p className="mb-1 text-xs text-text-tertiary">Outcome</p>
              {outcome ? (
                <Badge variant={OUTCOME_VARIANT_MAP[call.outcome] || 'default'}>
                  {outcome.label}
                </Badge>
              ) : (
                <span className="text-sm text-text-secondary">{'\u2014'}</span>
              )}
            </div>
            <MetaItem
              icon={<DollarSign size={14} />}
              label="Cost"
              value={formatCurrency(call.cost)}
            />
          </div>

          {/* Lead Score Visual */}
          {call.lead_score != null && (
            <div className="rounded-xl border border-border-primary bg-bg-secondary p-4">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-text-secondary">Lead Score</span>
                <span className="text-2xl font-bold text-text-primary">{call.lead_score}/10</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-bg-tertiary">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getScoreColor(call.lead_score)}`}
                  style={{ width: `${(call.lead_score / 10) * 100}%` }}
                />
              </div>
            </div>
          )}

          {/* Extracted Data */}
          {(call.truck_type || call.fleet_size || call.mc_number || call.preferred_lanes) && (
            <div className="rounded-xl border border-border-primary bg-bg-secondary p-4">
              <h3 className="mb-3 text-sm font-semibold text-text-primary uppercase tracking-wider">
                Extracted Data
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {call.truck_type && (
                  <DataItem icon={<Truck size={14} />} label="Truck Type" value={call.truck_type} />
                )}
                {call.fleet_size && (
                  <DataItem icon={<Users size={14} />} label="Fleet Size" value={call.fleet_size} />
                )}
                {call.mc_number && (
                  <DataItem icon={<Hash size={14} />} label="MC Number" value={call.mc_number} />
                )}
                {call.preferred_lanes && (
                  <DataItem icon={<MapPin size={14} />} label="Preferred Lanes" value={call.preferred_lanes} />
                )}
              </div>
            </div>
          )}

          {/* AI Summary */}
          {call.ai_summary && (
            <div className="rounded-xl border border-border-primary bg-bg-secondary p-4">
              <h3 className="mb-2 text-sm font-semibold text-text-primary uppercase tracking-wider">
                AI Summary
              </h3>
              <p className="text-sm leading-relaxed text-text-secondary">{call.ai_summary}</p>
            </div>
          )}

          {/* Full Transcript */}
          {transcriptLines.length > 0 && (
            <div className="rounded-xl border border-border-primary bg-bg-secondary p-4">
              <h3 className="mb-3 text-sm font-semibold text-text-primary uppercase tracking-wider">
                Transcript
              </h3>
              <div className="max-h-80 space-y-1.5 overflow-y-auto rounded-lg bg-bg-primary p-3">
                {transcriptLines.map((line) => (
                  <p
                    key={line.id}
                    className={`rounded-lg px-3 py-2 text-sm ${
                      line.type === 'ai'
                        ? 'bg-accent-blue/10 text-text-primary'
                        : line.type === 'human'
                        ? 'bg-accent-purple/10 text-text-primary'
                        : 'text-text-tertiary'
                    }`}
                  >
                    {line.text}
                  </p>
                ))}
              </div>
            </div>
          )}

          {/* Audio Player */}
          {call.recording_url && (
            <div className="rounded-xl border border-border-primary bg-bg-secondary p-4">
              <h3 className="mb-3 text-sm font-semibold text-text-primary uppercase tracking-wider">
                Recording
              </h3>
              <audio
                ref={audioRef}
                src={call.recording_url}
                onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime || 0)}
                onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
                onEnded={() => setIsPlaying(false)}
                preload="metadata"
              />
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-blue text-white hover:bg-accent-blue/80 transition-colors"
                >
                  {isPlaying ? (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                      <rect x="2" y="1" width="4" height="12" rx="1" />
                      <rect x="8" y="1" width="4" height="12" rx="1" />
                    </svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                      <path d="M2 1.5v11l10-5.5z" />
                    </svg>
                  )}
                </button>
                <div className="flex-1">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-bg-tertiary">
                    <div
                      className="h-full rounded-full bg-accent-blue transition-all"
                      style={{ width: duration ? `${(currentTime / duration) * 100}%` : '0%' }}
                    />
                  </div>
                </div>
                <span className="min-w-[70px] text-right font-mono text-xs text-text-secondary">
                  {formatSeconds(currentTime)} / {formatSeconds(duration)}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-1">
                {[1, 1.5, 2].map((rate) => (
                  <button
                    key={rate}
                    onClick={() => changeSpeed(rate)}
                    className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                      playbackRate === rate
                        ? 'bg-accent-blue/20 text-accent-blue'
                        : 'text-text-tertiary hover:text-text-secondary'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 border-t border-border-primary pt-4">
            <Button variant="primary" className="flex-1">
              Create Lead
            </Button>
            <Button variant="danger" className="flex-1">
              Add to DNC
            </Button>
            <Button variant="secondary" className="flex-1">
              Re-call
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetaItem({ icon, label, value }) {
  return (
    <div className="rounded-lg border border-border-primary bg-bg-secondary p-3">
      <div className="mb-1 flex items-center gap-1.5 text-text-tertiary">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <p className="text-sm font-medium text-text-primary">{value}</p>
    </div>
  );
}

function DataItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 text-text-tertiary">{icon}</span>
      <div>
        <p className="text-xs text-text-tertiary">{label}</p>
        <p className="text-sm text-text-primary">{value}</p>
      </div>
    </div>
  );
}

function formatSeconds(s) {
  if (!s || isNaN(s)) return '0:00';
  const mins = Math.floor(s / 60);
  const secs = Math.floor(s % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
