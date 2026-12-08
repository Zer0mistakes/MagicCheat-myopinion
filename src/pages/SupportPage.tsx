import { useState } from 'react';
import { ExternalLink, MessageCircle, Send } from 'lucide-react';
import {
  DISCORD_URL,
  MANUAL_PAYMENT_TEXT,
  TELEGRAM_HANDLE,
  TELEGRAM_PAYMENT_URL,
} from '../data/seed';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Input, Textarea } from '../components/ui/Input';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { SeoHead } from '../components/ui/SeoHead';

export function SupportPage() {
  const { currentUser, submitSupportTicket } = useStore();
  const [contact, setContact] = useState(currentUser?.telegram || currentUser?.email || '');
  const [topic, setTopic] = useState('Техническая поддержка');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim() || !message.trim()) return;
    submitSupportTicket(contact, topic, message);
    setMessage('');
  };

  return (
    <main className="mc-page">
      <SeoHead
        title="Поддержка — MAGICCHEAT"
        description="Служба поддержки MAGICCHEAT: связь в Telegram @millex, Discord и форма обращения."
        canonicalPath="/support"
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Поддержка' }]} />

        <h1 className="mc-display" style={{ fontSize: 'clamp(28px, 3.5vw, 40px)', marginBottom: 18 }}>
          Центр поддержки MAGICCHEAT
        </h1>

        <div className="mc-grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="mc-card" style={{ padding: 24 }}>
              <h2 className="mc-display" style={{ fontSize: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                <MessageCircle size={19} color="var(--mc-accent)" /> Прямой контакт в Telegram
              </h2>
              <p className="mc-muted" style={{ fontSize: 14, marginTop: 10 }}>
                {MANUAL_PAYMENT_TEXT}. Также в Telegram решаются вопросы по запуску сборок, перепривязке HWID и замене ключей.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
                <a
                  href={TELEGRAM_PAYMENT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mc-btn mc-btn--primary"
                >
                  Написать {TELEGRAM_HANDLE} <ExternalLink size={15} />
                </a>
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mc-btn mc-btn--secondary"
                >
                  Discord <ExternalLink size={15} />
                </a>
              </div>
            </div>

            <div className="mc-card" style={{ padding: 24 }}>
              <h3 className="mc-display" style={{ fontSize: 18, marginBottom: 8 }}>Режим работы</h3>
              <p className="mc-muted" style={{ fontSize: 14 }}>
                Дежурные специалисты на связи ежедневно. Среднее время отклика в Telegram — 5–15 минут.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mc-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 className="mc-display" style={{ fontSize: 20 }}>Внутреннее обращение</h2>
            <Input
              label="Контакт для ответа (Telegram / Email)"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="@username или email"
              required
            />
            <Input
              label="Тема"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              required
            />
            <Textarea
              label="Сообщение"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Опишите проблему, версию Windows и название продукта..."
              required
            />
            <Button type="submit" variant="primary" size="lg" fullWidth>
              <Send size={16} /> Отправить тикет
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
