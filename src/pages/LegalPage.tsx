import { Breadcrumb } from '../components/ui/NavigationUI';
import { SeoHead } from '../components/ui/SeoHead';

export type LegalKind = 'privacy' | 'terms' | 'cookie';

const LEGAL_COPY: Record<
  LegalKind,
  { title: string; path: string; sections: Array<{ heading: string; text: string }> }
> = {
  privacy: {
    title: 'Политика конфиденциальности MAGICCHEAT',
    path: '/privacy',
    sections: [
      {
        heading: '1. Собираемые данные',
        text: 'Сервис MAGICCHEAT хранит только минимально необходимые учётные данные: email, никнейм, историю заказов, статистику реферальных приглашений и выбранный контакт Telegram.',
      },
      {
        heading: '2. Защита информации',
        text: 'Конфиденциальные ключи, секреты 2FA и платёжные отметки не передаются третьим лицам и маскируются в пользовательском интерфейсе до момента явного просмотра владельцем.',
      },
    ],
  },
  terms: {
    title: 'Пользовательское соглашение MAGICCHEAT',
    path: '/terms',
    sections: [
      {
        heading: '1. Общие положения',
        text: 'Оформляя заказ на сайте MAGICCHEAT, пользователь подтверждает согласие с правилами использования цифровых продуктов, системными требованиями и политикой статусов.',
      },
      {
        heading: '2. Цифровая выдача и возвраты',
        text: 'После выдачи уникального ключа возврат осуществляется исключительно в случаях подтверждённой технической неработоспособности продукта при содействии поддержки.',
      },
      {
        heading: '3. Оплата и пополнение',
        text: 'Оплата и пополнение баланса осуществляются через баланс личного кабинета либо через официального менеджера Telegram @millex.',
      },
    ],
  },
  cookie: {
    title: 'Политика cookie-файлов MAGICCHEAT',
    path: '/cookie',
    sections: [
      {
        heading: '1. Назначение файлов cookie и localStorage',
        text: 'Сайт использует локальное хранилище браузера для сохранения вашей корзины, активной сессии авторизации, применённых промокодов и реферального кода приглашения.',
      },
      {
        heading: '2. Управление хранилищем',
        text: 'Вы можете очистить данные браузера в любой момент, однако это приведёт к сбросу текущей корзины и локальной сессии.',
      },
    ],
  },
};

export function LegalPage({ kind }: { kind: LegalKind }) {
  const doc = LEGAL_COPY[kind];

  return (
    <main className="mc-page">
      <SeoHead
        title={doc.title}
        description={`${doc.title} — официальный документ сервиса MAGICCHEAT.`}
        canonicalPath={doc.path}
      />
      <div className="mc-container" style={{ maxWidth: 880 }}>
        <Breadcrumb items={[{ label: 'Главная', to: '/' }, { label: doc.title }]} />
        <article className="mc-card" style={{ padding: 'clamp(22px, 3.5vw, 36px)' }}>
          <h1 className="mc-display" style={{ fontSize: 'clamp(24px, 3vw, 34px)', marginBottom: 20 }}>
            {doc.title}
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {doc.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="mc-display" style={{ fontSize: 18, marginBottom: 6 }}>
                  {sec.heading}
                </h2>
                <p className="mc-muted" style={{ fontSize: 14.5 }}>
                  {sec.text}
                </p>
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
