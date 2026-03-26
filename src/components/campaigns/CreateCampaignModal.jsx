import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import CSVUploader from './CSVUploader';
import { TIMEZONES } from '../../lib/constants';
import { useCreateCampaign, useUploadCampaignLeads } from '../../hooks/useCampaigns';
import { cn } from '../../lib/utils';

const campaignSchema = z.object({
  name: z.string().min(1, 'Campaign name is required'),
  description: z.string().optional(),
  vapi_assistant_id: z.string().optional(),
  twilio_phone_number_id: z.string().optional(),
  calls_per_hour: z.coerce.number().min(1).max(500).default(60),
  max_concurrent_calls: z.coerce.number().min(1).max(50).default(5),
  calling_window_start: z.string().default('09:00'),
  calling_window_end: z.string().default('17:00'),
  timezone: z.string().default('America/New_York'),
  retry_enabled: z.boolean().default(false),
  retry_delay_hours: z.coerce.number().min(1).max(72).default(4),
  max_retries: z.coerce.number().min(0).max(10).default(2),
});

const STEPS = [
  { num: 1, label: 'Basic Info' },
  { num: 2, label: 'Upload Leads' },
  { num: 3, label: 'Schedule' },
  { num: 4, label: 'Review' },
];

export default function CreateCampaignModal({ open, onClose }) {
  const [step, setStep] = useState(1);
  const [leads, setLeads] = useState([]);

  const createCampaign = useCreateCampaign();
  const uploadLeads = useUploadCampaignLeads();

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(campaignSchema),
    defaultValues: {
      name: '',
      description: '',
      vapi_assistant_id: '',
      twilio_phone_number_id: '',
      calls_per_hour: 60,
      max_concurrent_calls: 5,
      calling_window_start: '09:00',
      calling_window_end: '17:00',
      timezone: 'America/New_York',
      retry_enabled: false,
      retry_delay_hours: 4,
      max_retries: 2,
    },
  });

  const values = watch();

  const handleNext = async () => {
    if (step === 1) {
      const valid = await trigger(['name']);
      if (!valid) return;
    }
    setStep((s) => Math.min(s + 1, 4));
  };

  const handleBack = () => setStep((s) => Math.max(s - 1, 1));

  const handleLeadsUploaded = (parsedLeads) => {
    setLeads(parsedLeads);
  };

  const handleLaunch = async (data) => {
    try {
      const campaign = await createCampaign.mutateAsync({
        ...data,
        status: 'active',
        total_leads: leads.length,
        calls_completed: 0,
      });
      if (leads.length > 0) {
        await uploadLeads.mutateAsync({ campaignId: campaign.id, leads });
      }
      handleClose();
    } catch (err) {
      // Error handling is managed by react-query
    }
  };

  const handleSaveDraft = async (data) => {
    try {
      const campaign = await createCampaign.mutateAsync({
        ...data,
        status: 'draft',
        total_leads: leads.length,
        calls_completed: 0,
      });
      if (leads.length > 0) {
        await uploadLeads.mutateAsync({ campaignId: campaign.id, leads });
      }
      handleClose();
    } catch (err) {
      // Error handling is managed by react-query
    }
  };

  const handleClose = () => {
    setStep(1);
    setLeads([]);
    reset();
    onClose();
  };

  const inputClass =
    'w-full rounded-lg border border-border-primary bg-bg-tertiary px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-blue/50';

  const labelClass = 'block text-sm font-medium text-text-secondary mb-1';

  return (
    <Modal open={open} onClose={handleClose} title="Create Campaign" size="lg">
      {/* Step indicator */}
      <div className="flex items-center justify-center gap-0 mb-8">
        {STEPS.map((s, i) => (
          <div key={s.num} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold transition-colors',
                  step >= s.num
                    ? 'bg-accent-blue text-white'
                    : 'bg-bg-tertiary text-text-secondary'
                )}
              >
                {s.num}
              </div>
              <span className="text-xs text-text-secondary mt-1 whitespace-nowrap">{s.label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={cn(
                  'w-16 h-0.5 mx-2 mb-5',
                  step > s.num ? 'bg-accent-blue' : 'bg-bg-tertiary'
                )}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Basic Info */}
      {step === 1 && (
        <div className="space-y-4">
          <div>
            <label className={labelClass}>Campaign Name *</label>
            <input
              {...register('name')}
              className={inputClass}
              placeholder="e.g. Q1 Outreach"
            />
            {errors.name && (
              <p className="text-xs text-accent-red mt-1">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass}>Description</label>
            <textarea
              {...register('description')}
              className={cn(inputClass, 'min-h-[80px] resize-y')}
              placeholder="Brief campaign description..."
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>VAPI Assistant ID</label>
              <input
                {...register('vapi_assistant_id')}
                className={inputClass}
                placeholder="asst_..."
              />
            </div>
            <div>
              <label className={labelClass}>Twilio Phone Number ID</label>
              <input
                {...register('twilio_phone_number_id')}
                className={inputClass}
                placeholder="PN..."
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Upload Leads */}
      {step === 2 && (
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-text-primary mb-1">Upload Lead List</h3>
            <p className="text-xs text-text-secondary mb-4">
              Upload a CSV file with a &quot;phone&quot; or &quot;phone_number&quot; column. Name and company columns will be auto-mapped.
            </p>
            <CSVUploader onUpload={handleLeadsUploaded} />
          </div>
          {leads.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-accent-green bg-accent-green/10 rounded-lg px-4 py-3">
              {leads.length} leads loaded and ready
            </div>
          )}
        </div>
      )}

      {/* Step 3: Schedule */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Calls Per Hour</label>
              <input
                type="number"
                {...register('calls_per_hour')}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Max Concurrent Calls</label>
              <input
                type="number"
                {...register('max_concurrent_calls')}
                className={inputClass}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Window Start</label>
              <input
                type="time"
                {...register('calling_window_start')}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Window End</label>
              <input
                type="time"
                {...register('calling_window_end')}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Timezone</label>
              <select {...register('timezone')} className={inputClass}>
                {TIMEZONES.map((tz) => (
                  <option key={tz} value={tz}>{tz.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="border-t border-border-primary pt-4">
            <div className="flex items-center gap-3 mb-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  {...register('retry_enabled')}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-bg-tertiary rounded-full peer peer-checked:bg-accent-blue transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
              </label>
              <span className="text-sm text-text-primary">Enable Retries</span>
            </div>
            {values.retry_enabled && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Retry Delay (hours)</label>
                  <input
                    type="number"
                    {...register('retry_delay_hours')}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Max Retries</label>
                  <input
                    type="number"
                    {...register('max_retries')}
                    className={inputClass}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Step 4: Review & Launch */}
      {step === 4 && (
        <div className="space-y-5">
          <div className="rounded-lg border border-border-primary bg-bg-tertiary/50 p-4 space-y-3">
            <h4 className="text-sm font-semibold text-text-primary">Campaign Summary</h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <div className="text-text-secondary">Name</div>
              <div className="text-text-primary">{values.name || '—'}</div>
              <div className="text-text-secondary">Description</div>
              <div className="text-text-primary">{values.description || '—'}</div>
              <div className="text-text-secondary">VAPI Assistant</div>
              <div className="text-text-primary font-mono text-xs">{values.vapi_assistant_id || '—'}</div>
              <div className="text-text-secondary">Twilio Phone</div>
              <div className="text-text-primary font-mono text-xs">{values.twilio_phone_number_id || '—'}</div>
            </div>
          </div>

          <div className="rounded-lg border border-border-primary bg-bg-tertiary/50 p-4 space-y-3">
            <h4 className="text-sm font-semibold text-text-primary">Leads</h4>
            <p className="text-sm text-text-primary font-mono">{leads.length} leads uploaded</p>
          </div>

          <div className="rounded-lg border border-border-primary bg-bg-tertiary/50 p-4 space-y-3">
            <h4 className="text-sm font-semibold text-text-primary">Schedule</h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <div className="text-text-secondary">Calls/Hour</div>
              <div className="text-text-primary font-mono">{values.calls_per_hour}</div>
              <div className="text-text-secondary">Max Concurrent</div>
              <div className="text-text-primary font-mono">{values.max_concurrent_calls}</div>
              <div className="text-text-secondary">Calling Window</div>
              <div className="text-text-primary">{values.calling_window_start} – {values.calling_window_end}</div>
              <div className="text-text-secondary">Timezone</div>
              <div className="text-text-primary">{values.timezone}</div>
              <div className="text-text-secondary">Retries</div>
              <div className="text-text-primary">
                {values.retry_enabled
                  ? `Up to ${values.max_retries}x, ${values.retry_delay_hours}h delay`
                  : 'Disabled'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border-primary">
        <div>
          {step > 1 && (
            <Button variant="ghost" onClick={handleBack}>
              Back
            </Button>
          )}
        </div>
        <div className="flex items-center gap-3">
          {step < 4 && (
            <Button variant="primary" onClick={handleNext}>
              Next
            </Button>
          )}
          {step === 4 && (
            <>
              <Button
                variant="secondary"
                onClick={handleSubmit(handleSaveDraft)}
                loading={createCampaign.isPending}
              >
                Save as Draft
              </Button>
              <Button
                variant="primary"
                onClick={handleSubmit(handleLaunch)}
                loading={createCampaign.isPending || uploadLeads.isPending}
              >
                Launch Campaign
              </Button>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
