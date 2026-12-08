import { useState } from 'react';
import { ExternalLink, Send } from 'lucide-react';
import { DISCORD_URL, MANUAL_PAYMENT_TEXT, TELEGRAM_PAYMENT_URL } from '../../data/seed';
import { useStore } from '../../context/StoreContext';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';

export function SupportModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { currentUser, submitSupportTicket } = useStore();
  const [contact, setContact] = useState(currentUser?.telegram || currentUser?.email || '');
  const [topic, setTopic] = useState('Вопрос по запуску или оплате');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim() || !message.trim()) return;
    submitSupportTicket(contact, topic, message);
    setMessage('');
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Поддержка MAGICCHEAT"
      subtitle="Оперативная помощь с установкой, оплатой и восстановлением доступа"
      maxWidth={540}
    >
      <div
        className="mc-panel"
        style={{
          padding: 16,
          marginBottom: 18,
          background: 'var(--mc-accent-soft)',
          borderColor: 'var(--mc-border-card)',
        }}
      >
        <p style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 10 }}>{MANUAL_PAYMENT_TEXT}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <a
            href={TELEGRAM_PAYMENT_URL}
            target="_blank"
            rel="noreferrer"
            className="mc-btn mc-btn--primary mc-btn--sm"
          >
            Написать @millex в Telegram <ExternalLink size={14} />
          </a>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="mc-btn mc-btn--secondary mc-btn--sm"
          >
            Discord-сервер <ExternalLink size={14} />
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Input
          label="Ваш Telegram или Email"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="@username или mail@example.com"
          required
        />
        <Input
          label="Тема обращения"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          required
        />
        <Textarea
          label="Описание вопроса"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Опишите задачу, укажите номер заказа или название продукта..."
          required
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <Button variant="ghost" onClick={onClose}>
            Закрыть
          </Button>
          <Button type="submit" variant="primary">
            <Send size={15} /> Отправить обращение
          </Button>
        </div>
      </form>
    </Modal>
  );
}
