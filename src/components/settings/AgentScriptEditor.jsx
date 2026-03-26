import { useState } from 'react';
import Button from '../ui/Button';

const DEFAULT_PROMPT = `You are an AI cold calling agent for a trucking dispatch company. Your goal is to reach owner-operators and small fleet owners to offer dispatch services.

Key talking points:
- We handle all broker negotiations and load booking
- No upfront fees, we work on a percentage basis
- 24/7 dispatch support
- We help maximize revenue per mile

Be professional, friendly, and concise. If the lead is not interested, thank them for their time. If they request to be added to the Do Not Call list, confirm and end the call politely.`;

const EXAMPLE_CONVERSATION = `AI: Hi, this is Alex from DispatchPro. Am I speaking with the owner of the truck?

Lead: Yeah, that's me. What's this about?

AI: Great! I'm reaching out because we help owner-operators like yourself maximize their revenue by handling all dispatch and broker negotiations. We work on a percentage basis with no upfront fees. Would you be open to hearing how we could help increase your earnings per mile?

Lead: I might be interested. What percentage do you charge?

AI: We typically work at 5-8% depending on the volume. Many of our drivers see a 15-20% increase in their net revenue because we negotiate better rates and keep trucks loaded consistently. Can I get your email to send over some details?`;

export default function AgentScriptEditor() {
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const [saved, setSaved] = useState(false);

  const charCount = prompt.length;
  const maxChars = 5000;

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Editor */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-text-primary">
            AI Agent System Prompt
          </label>
          <span
            className={`text-xs font-mono ${
              charCount > maxChars ? 'text-accent-red' : 'text-text-secondary'
            }`}
          >
            {charCount.toLocaleString()} / {maxChars.toLocaleString()}
          </span>
        </div>
        <textarea
          value={prompt}
          onChange={(e) => {
            setPrompt(e.target.value);
            setSaved(false);
          }}
          rows={14}
          className="w-full px-4 py-3 rounded-lg bg-bg-tertiary border border-border-primary text-text-primary placeholder:text-text-secondary text-sm font-mono leading-relaxed resize-y focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          placeholder="Enter your AI agent's system prompt..."
        />
      </div>

      {/* Save */}
      <div className="flex items-center gap-3">
        <Button
          variant="primary"
          onClick={handleSave}
          disabled={charCount > maxChars}
        >
          Save Changes
        </Button>
        {saved && (
          <span className="text-sm text-accent-green">Script saved successfully.</span>
        )}
      </div>

      {/* Preview */}
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-text-primary">
          Conversation Preview
        </h3>
        <p className="text-xs text-text-secondary">
          Example of how the AI agent might use this script in a call.
        </p>
        <div className="rounded-lg bg-bg-tertiary border border-border-primary p-4 space-y-3">
          {EXAMPLE_CONVERSATION.split('\n\n').map((block, i) => {
            const isAI = block.startsWith('AI:');
            return (
              <div key={i} className="flex gap-3">
                <span
                  className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${
                    isAI
                      ? 'bg-accent-blue/15 text-accent-blue'
                      : 'bg-accent-purple/15 text-accent-purple'
                  }`}
                >
                  {isAI ? 'AI' : 'Lead'}
                </span>
                <p className="text-sm text-text-primary leading-relaxed">
                  {block.replace(/^(AI|Lead):\s*/, '')}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
