import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mountain, Mail, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/stores/authStore';
import { useToastStore } from '@/stores/toastStore';
import { redirectAfterAuth } from '@/lib/auth';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const addToast = useToastStore((s) => s.addToast);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      addToast('Introdu adresa de email sau username', 'error');
      return;
    }
    if (!password.trim()) {
      addToast('Introdu parola', 'error');
      return;
    }

    setLoading(true);
    try {
      await login(email.trim(), password);
      addToast('Autentificare reușită', 'success');
      redirectAfterAuth(useAuthStore.getState().user);
    } catch (err) {
      addToast(err instanceof Error ? err.message : 'Autentificare eșuată', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-forest-700 flex items-center justify-center mx-auto mb-4">
            <Mountain className="w-8 h-8 text-beige-50" />
          </div>
          <h1 className="text-display text-2xl font-bold text-forest-900 dark:text-beige-50">
            Autentificare utilizator
          </h1>
          <p className="text-forest-600 dark:text-forest-400 mt-2 text-sm">
            Conectează-te pentru a salva trasee, rezerva glamping și organiza excursii
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white dark:bg-forest-900 shadow-card p-6 sm:p-8 space-y-4"
        >
          <label className="block">
            <span className="text-sm font-medium text-forest-700 dark:text-forest-300 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" /> Email sau username
            </span>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin sau nume@email.com"
              autoComplete="username"
              className="w-full px-4 py-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-forest-700 dark:text-forest-300 mb-2 flex items-center gap-2">
              <Lock className="w-4 h-4" /> Parolă
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950"
            />
          </label>
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? 'Se conectează...' : 'Conectare'}
          </Button>
          <p className="text-center text-xs text-forest-500">
            Cont demo: admin@trailnest.ro / admin123 sau user@trailnest.ro / user123
          </p>
        </form>

        <p className="text-center mt-6 text-sm text-forest-600 dark:text-forest-400">
          Nu ai cont?{' '}
          <Link to="/register" className="text-forest-700 dark:text-forest-300 font-medium hover:underline">
            Înregistrează-te
          </Link>
          {' · '}
          <Link to="/" className="text-forest-700 dark:text-forest-300 font-medium hover:underline">
            Continuă fără cont
          </Link>
        </p>
      </div>
    </div>
  );
}
