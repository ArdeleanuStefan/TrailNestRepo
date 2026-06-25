import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mountain, Mail, Lock, User } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/stores/authStore';
import { useToastStore } from '@/stores/toastStore';

const inputClassName =
  'w-full px-4 py-3 rounded-xl border border-forest-200 dark:border-forest-700 bg-beige-50 dark:bg-forest-950';

export function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((s) => s.register);
  const addToast = useToastStore((s) => s.addToast);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim() || !email.trim() || !password || !confirmPassword) {
      addToast('Completează toate câmpurile', 'error');
      return;
    }
    if (password !== confirmPassword) {
      addToast('Parolele nu coincid', 'error');
      return;
    }

    setLoading(true);
    try {
      await register({
        username: username.trim(),
        email: email.trim(),
        password,
        confirmPassword,
      });
      addToast('Cont creat cu succes', 'success');
      navigate('/');
    } catch (err) {
      addToast(err instanceof Error ? err.message : 'Înregistrare eșuată', 'error');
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
            Creează cont
          </h1>
          <p className="text-forest-600 dark:text-forest-400 mt-2 text-sm">
            Înregistrează-te pentru a salva trasee și rezerva glamping
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white dark:bg-forest-900 shadow-card p-6 sm:p-8 space-y-4"
        >
          <label className="block">
            <span className="text-sm font-medium text-forest-700 dark:text-forest-300 mb-2 flex items-center gap-2">
              <User className="w-4 h-4" /> Username
            </span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="miruna"
              autoComplete="username"
              className={inputClassName}
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-forest-700 dark:text-forest-300 mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" /> Email
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nume@email.com"
              autoComplete="email"
              className={inputClassName}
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
              autoComplete="new-password"
              className={inputClassName}
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-forest-700 dark:text-forest-300 mb-2 flex items-center gap-2">
              <Lock className="w-4 h-4" /> Confirmă parola
            </span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
              className={inputClassName}
            />
          </label>
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? 'Se creează contul...' : 'Înregistrare'}
          </Button>
          <p className="text-center text-xs text-forest-500">
            Parola trebuie să aibă cel puțin 6 caractere
          </p>
        </form>

        <p className="text-center mt-6 text-sm text-forest-600 dark:text-forest-400">
          Ai deja cont?{' '}
          <Link to="/login" className="text-forest-700 dark:text-forest-300 font-medium hover:underline">
            Autentifică-te
          </Link>
        </p>
      </div>
    </div>
  );
}
