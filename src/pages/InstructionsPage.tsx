import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, ExternalLink, Monitor, Shield } from 'lucide-react';
import { TELEGRAM_HANDLE, TELEGRAM_PAYMENT_URL } from '../data/seed';
import { Breadcrumb } from '../components/ui/NavigationUI';
import { SeoHead } from '../components/ui/SeoHead';

const STEPS = [
  {
    title: '1. Проверка совместимости системы',
    desc: 'Убедитесь, что установлена Windows 10 (21H2+) или Windows 11 (22H2–24H2) x64 и в описании выбранного продукта нет ограничений под вашу сборку.',
    icon: Monitor,
  },
  {
    title: '2. Подготовка безопасности Windows',
    desc: 'Отключите Memory Integrity (Целостность памяти) в разделе «Изоляция ядра» и добавьте папку с загрузчиком в исключения Защитника Windows.',
    icon: Shield,
  },
  {
    title: '3. Настройка режима экрана в игре',
    desc: 'Переключите графику игры в режим «Окно без рамок» (Borderless) и отключите сторонние оверлеи, которые могут перекрывать отрисовку.',
    icon: CheckCircle2,
  },
  {
    title: '4. Активация ключа MAGICCHEAT',
    desc: 'Скопируйте выданный ключ вида MC-XXXX-XXXX-XXXX из личного кабинета, вставьте в клиент и дождитесь инициализации.',
    icon: BookOpen,
  },
];

export function InstructionsPage() {
  return (
    <main className="mc-page">
      <SeoHead
        title="Инструкции по запуску — MAGICCHEAT"
        description="Пошаговое руководство по подготовке Windows, настройке игры и активации ключей MAGICCHEAT."
        canonicalPath="/instructions"
      />
      <div className="mc-container">
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: 'Инструкции' }]} />

        <div className="mc-section-head">
          <div>
            <div className="mc-eyebrow">Запуск и настройка</div>
            <h1 className="mc-display" style={{ fontSize: 'clamp(28px, 3.5vw, 40px)' }}>
              Инструкции по запуску
            </h1>
          </div>
          <a
            href={TELEGRAM_PAYMENT_URL}
            target="_blank"
            rel="noreferrer"
            className="mc-btn mc-btn--secondary mc-btn--sm"
          >
            Помощь в Telegram {TELEGRAM_HANDLE} <ExternalLink size={14} />
          </a>
        </div>

        <div className="mc-grid-2">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="mc-card" style={{ padding: 24, display: 'flex', gap: 14 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--mc-radius-md)',
                    background: 'var(--mc-accent-soft)',
                    border: '1px solid var(--mc-border-card)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--mc-accent)',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <h2 className="mc-display" style={{ fontSize: 18, marginBottom: 8 }}>
                    {step.title}
                  </h2>
                  <p className="mc-muted" style={{ fontSize: 14 }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mc-panel" style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <div>
            <h2 className="mc-display" style={{ fontSize: 20 }}>
              Нужна инструкция для конкретной сборки?
            </h2>
            <p className="mc-muted" style={{ fontSize: 14, marginTop: 4 }}>
              На каждой странице товара указаны точные требования и шаги запуска именно под выбранную игру.
            </p>
          </div>
          <Link to="/catalog" className="mc-btn mc-btn--primary">
            Открыть каталог
          </Link>
        </div>
      </div>
    </main>
  );
}
