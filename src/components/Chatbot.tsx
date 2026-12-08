import { useEffect, useRef, useState, type FormEvent } from 'react';
import { config, SERVICES, RELOCATION_NOTE } from '../config';

type Msg = { id: string; from: 'bot' | 'user'; text: string; action?: 'screening' };

const SERVICE_LIST = SERVICES.map((s) => s.title).join('; ');
const TOPICS =
  'You can ask me about our services, our Utah service area, careers, the self-screening, or how to contact us.';

const SERVICE_KEYWORDS: { re: RegExp; index: number }[] = [
  { re: /residential|habilitation/, index: 0 },
  { re: /employment/, index: 1 },
  { re: /respite/, index: 2 },
  { re: /supported/, index: 3 },
];

function answer(input: string): Msg {
  const t = input
    .toLowerCase()
    .replace(/[^\w\s'-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const bot = (text: string, action?: 'screening'): Msg => ({
    id: crypto.randomUUID(),
    from: 'bot',
    text,
    action,
  });

  if (/\b(911|emergency|emergencies|urgent|crisis|danger)\b/.test(t)) {
    return bot('If this is an emergency, please contact emergency services right away. This chatbot cannot help with emergencies.');
  }

  if (/^(hi|hello|hey|hola|good (morning|afternoon|evening))( there)?$/.test(t)) {
    return bot('Hello! ' + TOPICS);
  }
  if (/how are you/.test(t)) {
    return bot("I'm doing well, thank you! " + TOPICS);
  }
  if (/\b(thanks|thank you|thx)\b/.test(t)) {
    return bot('You are welcome! Is there anything else I can help with?');
  }
  if (/\b(bye|goodbye)\b/.test(t)) {
    return bot('Goodbye! Take care.');
  }

  if (/\b(phone|telephone|call|email|e-mail|mail|address|contact|reach|number|social|facebook|instagram|linkedin)\b/.test(t)) {
    const parts: string[] = [];
    if (config.phone) parts.push('Phone: ' + config.phone);
    if (config.email) parts.push('Email: ' + config.email);
    if (config.address) parts.push('Address: ' + config.address);
    if (config.location) parts.push('Location: ' + config.location);
    return bot(
      parts.length > 0
        ? 'You can reach us here. ' + parts.join(' | ')
        : 'Our contact details will be added soon. Please see the Contact section of this page.'
    );
  }

  if (/\b(screen|screening|eligible|eligibility|qualify|qualified)\b/.test(t)) {
    return bot(
      'You can take our short self-screening. It covers two paths: looking for care services, or applying as a Caregiver. It is a preliminary screening only, not an official eligibility determination.',
      'screening'
    );
  }

  if (/\b(jobs?|careers?|caregivers?|apply|applying|application|hiring|hire|positions?|vacanc\w+|openings?)\b/.test(t)) {
    return bot(
      'We currently list one open position: Caregiver, in Utah. Please see the Careers section to apply. ' +
        (config.email ? '' : 'Online applications will open soon.')
    );
  }

  if (/\b(team|staff|employees|managers?|director)\b/.test(t)) {
    return bot(
      config.team.length > 0
        ? 'Our team: ' + config.team.map((m) => m.name + ' (' + m.role + ')').join('; ') + '.'
        : 'Team information will be added soon. Please see the Our Team section of this page.'
    );
  }

  const specific = SERVICE_KEYWORDS.find((k) => k.re.test(t));
  if (specific) {
    const s = SERVICES[specific.index];
    return bot(s.title + ': ' + s.text + ' For more details, please see the Contact section.');
  }

  if (/\b(about|who are you|what is hopebridge|what do you do|tell me more|company)\b/.test(t)) {
    return bot(
      'HopeBridge Residential Care LLC offers four services: ' +
        SERVICE_LIST +
        '. Direct care services are currently available to Utah residents.'
    );
  }

  if (/\b(utah|area|where|location|located|relocate|relocating|relocation|move|moving|outside|city|cities|state|county)\b/.test(t)) {
    return bot(
      'We work in Utah. ' +
        RELOCATION_NOTE +
        (config.serviceCities.length > 0 ? ' Cities: ' + config.serviceCities.join(', ') + '.' : '')
    );
  }

  if (/\b(install|app)\b/.test(t)) {
    return bot('If your browser allows it, an "Install app" button appears in the menu so you can add this site to your device.');
  }

  if (/\b(help|assist|question|questions)\b/.test(t)) {
    return bot("I'm happy to help. " + TOPICS);
  }

  if (/\b(service|services|offer|offers|provide|care|support)\b/.test(t)) {
    return bot('We offer four services: ' + SERVICE_LIST + '. See the Services section for more.');
  }

  return bot("I'm sorry, I don't have that information. Please see the Contact section of this page. " + TOPICS);
}

const CHIPS = ['Our services', 'Service area', 'Careers', 'Check eligibility', 'Contact info'];

export default function Chatbot({ onScreening }: { onScreening: () => void }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 'welcome',
      from: 'bot',
      text: 'Hello! I am the HopeBridge Chatbot. I can answer questions about our services, our Utah service area, careers, the self-screening and contact details. In an emergency, contact emergency services.',
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, typing, open]);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const send = (value: string) => {
    const v = value.trim();
    if (!v || typing) return;
    setMessages((m) => [...m, { id: crypto.randomUUID(), from: 'user', text: v }]);
    setText('');
    setTyping(true);
    timerRef.current = window.setTimeout(() => {
      setMessages((m) => [...m, answer(v)]);
      setTyping(false);
      inputRef.current?.focus();
    }, 600);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(text);
  };

  return (
    <>
      {!open && (
        <button className="chat-fab" onClick={() => setOpen(true)} aria-label="Open HopeBridge Chatbot">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-4 3v-3H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"
              stroke="#faf6ec"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
          <span>Chat with us</span>
        </button>
      )}
      {open && (
        <div className="chat" role="dialog" aria-label="HopeBridge Chatbot">
          <div className="chat-head">
            <strong>HopeBridge Chatbot</strong>
            <button className="icon-btn light" onClick={() => setOpen(false)} aria-label="Close chat">
              ×
            </button>
          </div>
          <div className="chat-body" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={'bubble ' + m.from}>
                {m.text}
                {m.action === 'screening' && (
                  <div>
                    <button
                      className="btn btn-small"
                      onClick={() => {
                        setOpen(false);
                        onScreening();
                      }}
                    >
                      Start self-screening
                    </button>
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="bubble bot typing" aria-label="HopeBridge Chatbot is typing">
                <span />
                <span />
                <span />
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div className="chips">
            {CHIPS.map((c) => (
              <button key={c} className="chip" onClick={() => send(c)} disabled={typing}>
                {c}
              </button>
            ))}
          </div>
          <form className="chat-form" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your question"
              aria-label="Type your question"
            />
            <button className="btn btn-small" type="submit" disabled={typing || !text.trim()}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
