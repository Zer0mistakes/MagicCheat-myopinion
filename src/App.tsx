import { useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { MessageCircle } from 'lucide-react';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { SupportModal } from './components/layout/SupportModal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { GamePage } from './pages/GamePage';
import { ProductPage } from './pages/ProductPage';
import { StatusesPage } from './pages/StatusesPage';
import { InstructionsPage } from './pages/InstructionsPage';
import { BlogPage } from './pages/BlogPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { AccountsPage } from './pages/AccountsPage';
import { ReferralPage } from './pages/ReferralPage';
import { RanksPage } from './pages/RanksPage';
import { BonusesPage } from './pages/BonusesPage';
import { PartnershipPage } from './pages/PartnershipPage';
import { SupportPage } from './pages/SupportPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { LegalPage } from './pages/LegalPage';
import { PaymentStatusPage } from './pages/PaymentStatusPage';
import { DeliveryPage } from './pages/DeliveryPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AuthPage } from './pages/AuthPage';
import { CabinetPage } from './pages/cabinet/CabinetPage';
import { AdminPage } from './pages/admin/AdminPage';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search]);
  return null;
}

function AppShell() {
  const [supportOpen, setSupportOpen] = useState(false);

  return (
    <>
      <ScrollToTop />
      <Header onOpenSupport={() => setSupportOpen(true)} />

      <Routes>
        <Route path="/" element={<HomePage onOpenSupport={() => setSupportOpen(true)} />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/games/:gameSlug" element={<GamePage />} />
        <Route path="/product/:productSlug" element={<ProductPage />} />
        <Route path="/statuses" element={<StatusesPage />} />
        <Route path="/instructions" element={<InstructionsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:articleSlug" element={<BlogArticlePage />} />
        <Route path="/accounts" element={<AccountsPage />} />
        <Route path="/referral" element={<ReferralPage />} />
        <Route path="/ranks" element={<RanksPage />} />
        <Route path="/bonuses" element={<BonusesPage />} />
        <Route path="/partnership" element={<PartnershipPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/privacy" element={<LegalPage kind="privacy" />} />
        <Route path="/terms" element={<LegalPage kind="terms" />} />
        <Route path="/cookie" element={<LegalPage kind="cookie" />} />
        <Route path="/payment-status" element={<PaymentStatusPage />} />
        <Route path="/delivery/:orderId" element={<DeliveryPage />} />

        {/* Auth */}
        <Route path="/auth/login" element={<AuthPage mode="login" />} />
        <Route path="/auth/register" element={<AuthPage mode="register" />} />
        <Route path="/auth/forgot" element={<AuthPage mode="forgot" />} />
        <Route path="/auth/reset" element={<AuthPage mode="reset" />} />

        {/* Cabinet (9 sections) */}
        <Route path="/profile" element={<CabinetPage />} />
        <Route path="/profile/:section" element={<CabinetPage />} />

        {/* Admin (15 sections) */}
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/:section" element={<AdminPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer onOpenSupport={() => setSupportOpen(true)} />

      <button
        type="button"
        aria-label="Открыть поддержку"
        onClick={() => setSupportOpen(true)}
        className="mc-btn mc-btn--primary"
        style={{
          position: 'fixed',
          right: 20,
          bottom: 20,
          zIndex: 60,
          width: 54,
          height: 54,
          padding: 0,
          borderRadius: '50%',
        }}
      >
        <MessageCircle size={22} />
      </button>

      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: 'var(--mc-bg-surface)',
            color: 'var(--mc-text-primary)',
            border: '1px solid var(--mc-border-card)',
            borderRadius: 'var(--mc-radius-md)',
            fontSize: '14px',
          },
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </HashRouter>
  );
}
