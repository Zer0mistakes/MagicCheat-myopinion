import { useState } from 'react';
import { Award, Send, Sparkles, Video } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { SeoHead } from '../components/ui/SeoHead';

export function PartnershipPage() {
  const { currentUser, submitPartnerApplication } = useStore();
  const [nickname, setNickname] = useState(currentUser?.nickname || '');
  const [platform, setPlatform] = useState('YouTube / Twitch');
  const [channelUrl, setChannelUrl] = useState('');
  const [audienceSize, setAudienceSize] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim() || !channelUrl.trim()) return;
    submitPartnerApplication(nickname, platform, channelUrl, audienceSize);
    setChannelUrl('');
    setAudienceSize('');
  };

  return (
    <main className="mc-page">
      <SeoHead
        title="Партнёрство и медиа-программа — MAGICCHEAT"
        description="Сотрудничество с блогерами, стримерами и медиа-каналами в партнёрской программе MAGICCHEAT."
        canonicalPath="/partnership"
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Партнёрство и медиа-программа' }]} />

        <div className="mc-grid-2" style={{ alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="mc-eyebrow" style={{ alignSelf: 'flex-start' }}>Медиа-альянс</div>
            <h1 className="mc-display-gradient" style={{ fontSize: 'clamp(28px, 3.6vw, 40px)' }}>
              Партнёрство и медиа-программа
            </h1>
            <p className="mc-muted" style={{ fontSize: 15 }}>
              Выпускаете ролики, стримите или ведёте игровое сообщество? Получайте тестовые ключи,
              персональный промокод для зрителей и процент с продаж.
            </p>
            <div className="mc-card" style={{ padding: 20, display: 'flex', gap: 12 }}>
              <Video size={20} color="var(--mc-accent)" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 700 }}>Бесплатный доступ для обзоров</div>
                <p className="mc-muted" style={{ fontSize: 13.5, marginTop: 4 }}>
                  Выдаём ключи на 7–30 дней на актуальные продукты с открытой записью контента.
                </p>
              </div>
            </div>
            <div className="mc-card" style={{ padding: 20, display: 'flex', gap: 12 }}>
              <Award size={20} color="var(--mc-accent-emerald)" style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 700 }}>Индивидуальная ставка от 10% до 25%</div>
                <p className="mc-muted" style={{ fontSize: 13.5, marginTop: 4 }}>
                  Повышенный процент выплат при регулярных интеграциях и активной аудитории.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mc-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 className="mc-display" style={{ fontSize: 22, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={19} color="var(--mc-accent)" /> Подать заявку
            </h2>
            <Input
              label="Ваш ник / Название канала"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Например: ArcanePlay"
              required
            />
            <div className="mc-field">
              <label className="mc-label" htmlFor="mc-partner-platform">Площадка</label>
              <select
                id="mc-partner-platform"
                className="mc-select"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
              >
                <option value="YouTube / Twitch">YouTube / Twitch</option>
                <option value="Telegram-канал">Telegram-канал</option>
                <option value="TikTok / Shorts">TikTok / Shorts</option>
                <option value="VK / Discord-комьюнити">VK / Discord-комьюнити</option>
              </select>
            </div>
            <Input
              label="Ссылка на канал или профиль"
              value={channelUrl}
              onChange={(e) => setChannelUrl(e.target.value)}
              placeholder="https://youtube.com/@channel"
              required
            />
            <Input
              label="Средние охваты / подписчики"
              value={audienceSize}
              onChange={(e) => setAudienceSize(e.target.value)}
              placeholder="Например: 15 000 подписчиков, 3 000 просмотров"
            />
            <Button type="submit" variant="primary" size="lg" fullWidth>
              <Send size={16} /> Отправить заявку
            </Button>
          </form>
        </div>
      </div>
    </main>
  );
}
