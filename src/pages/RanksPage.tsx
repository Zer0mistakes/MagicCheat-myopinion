import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Crown, HelpCircle, ShieldCheck } from 'lucide-react';
import { formatRub } from '../api/client';
import { useStore } from '../context/StoreContext';
import { RankCard } from '../components/cards/RankCard';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { RevealSection } from '../components/ui/RevealSection';
import { SeoHead } from '../components/ui/SeoHead';

export function RanksPage() {
  const { data, currentUser, currentRank, nextRank, rankProgressPercent } = useStore();
  const spent = currentUser?.lifetimeSpentRub ?? 0;

  const [barWidth, setBarWidth] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return rankProgressPercent;
    }
    return 0;
  });

  useEffect(() => {
    const raf = requestAnimationFrame(() => setBarWidth(rankProgressPercent));
    return () => cancelAnimationFrame(raf);
  }, [rankProgressPercent]);

  return (
    <main className="mc-page">
      <SeoHead
        title="Система рангов MAGICCHEAT — от Ученика до Архимага"
        description="Накопительная система рангов MAGICCHEAT: постоянные скидки до 15%, приоритетная поддержка и закрытые акции."
        canonicalPath="/ranks"
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Система рангов' }]} />

        {/* Intro & Progress */}
        <div className="mc-card" style={{ padding: 'clamp(20px, 3.5vw, 36px)', marginBottom: 28 }}>
          <div className="mc-eyebrow">
            <Crown size={14} /> Программа лояльности
          </div>
          <h1 className="mc-display-gradient" style={{ fontSize: 'clamp(26px, 3.8vw, 42px)' }}>
            Система рангов MAGICCHEAT
          </h1>
          <p className="mc-muted" style={{ maxWidth: 720, marginTop: 10, fontSize: 15 }}>
            Каждая подтверждённая покупка увеличивает вашу накопительную сумму. Сумма никогда не обнуляется, а скидка ранга автоматически применяется ко всем новым подходящим заказам.
          </p>

          <div className="mc-panel" style={{ marginTop: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
              <div>
                <span className="mc-subtle" style={{ fontSize: 12 }}>
                  {currentUser ? `Профиль ${currentUser.nickname}` : 'Гостевой прогресс (войдите в кабинет)'}
                </span>
                <div className="mc-display" style={{ fontSize: 20, marginTop: 2 }}>
                  Ранг {currentRank.level}: {currentRank.name} (-{currentRank.discountPercent}%)
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="mc-mono" style={{ fontSize: 18, fontWeight: 700, color: 'var(--mc-accent)' }}>
                  {formatRub(spent)}
                </div>
                <div className="mc-subtle" style={{ fontSize: 12 }}>
                  {nextRank
                    ? `До ранга «${nextRank.name}»: ${formatRub(Math.max(0, nextRank.minSpentRub - spent))}`
                    : 'Максимальный ранг достигнут!'}
                </div>
              </div>
            </div>
            <div className="mc-progress">
              <div className="mc-progress-fill" style={{ width: `${barWidth}%` }} />
            </div>
          </div>
        </div>

        {/* 5 Rank Cards */}
        <RevealSection>
          <div className="mc-grid-5" style={{ marginBottom: 32 }}>
            {data.ranks.map((rank) => (
              <RankCard
                key={rank.id}
                rank={rank}
                active={rank.id === currentRank.id}
                unlocked={spent >= rank.minSpentRub}
              />
            ))}
          </div>
        </RevealSection>

        {/* Rules & FAQ */}
        <RevealSection>
          <div className="mc-grid-3">
            <div className="mc-card" style={{ padding: 22 }}>
              <h2 className="mc-display" style={{ fontSize: 18, marginBottom: 8 }}>Порядок начисления</h2>
              <p className="mc-muted" style={{ fontSize: 13.5 }}>
                Сумма накоплений обновляется сразу после оплаты с баланса или подтверждения ручного перевода менеджером.
              </p>
            </div>
            <div className="mc-card" style={{ padding: 22 }}>
              <h2 className="mc-display" style={{ fontSize: 18, marginBottom: 8 }}>Применение скидки</h2>
              <p className="mc-muted" style={{ fontSize: 13.5 }}>
                Скидка ранга отображается в карточках тарифов и в корзине ещё до финального подтверждения заказа.
              </p>
            </div>
            <div className="mc-card" style={{ padding: 22 }}>
              <h2 className="mc-display" style={{ fontSize: 18, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck size={18} color="var(--mc-accent)" /> Возвраты и отмены
              </h2>
              <p className="mc-muted" style={{ fontSize: 13.5 }}>
                При отмене или возврате заказа сумма накоплений корректируется на стоимость отменённой покупки с пересчётом уровня.
              </p>
            </div>
          </div>
        </RevealSection>

        <div className="mc-panel" style={{ marginTop: 26, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <HelpCircle size={20} color="var(--mc-accent)" />
            <span style={{ fontSize: 14.5, fontWeight: 700 }}>
              Хотите посмотреть личный прогресс и активные привилегии?
            </span>
          </div>
          <Link to="/profile/ranks" className="mc-btn mc-btn--primary mc-btn--sm">
            Открыть в личном кабинете
          </Link>
        </div>
      </div>
    </main>
  );
}
