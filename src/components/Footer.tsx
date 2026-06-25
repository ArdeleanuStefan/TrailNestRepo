import { Link } from 'react-router-dom';
import { Mountain, Mail, Globe, MessageCircle, Camera } from 'lucide-react';

const footerLinks: Record<string, { label: string; to: string }[]> = {
  Explorează: [
    { label: 'Trasee', to: '/map' },
    { label: 'Glamping', to: '/glamping' },
    { label: 'Trasee populare', to: '/#popular' },
  ],
  Cont: [
    { label: 'Excursiile mele', to: '/favorites' },
    { label: 'Profil', to: '/profile' },
    { label: 'Rezervări', to: '/profile' },
  ],
  Suport: [
    { label: 'Centru de ajutor', to: '#' },
    { label: 'Sfaturi de siguranță', to: '#' },
    { label: 'Contact', to: '#' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-forest-900 text-beige-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-forest-600 flex items-center justify-center">
                <Mountain className="w-5 h-5" />
              </div>
              <span className="text-display text-xl font-semibold">TrailNest</span>
            </Link>
            <p className="text-forest-300 text-sm max-w-sm leading-relaxed mb-6">
              Descoperă trasee montane din România, planifică excursii de grup și rezervă cazări
              glamping — totul într-un singur loc.
            </p>
            <div className="flex gap-3">
              {[Camera, MessageCircle, Globe, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-forest-800 hover:bg-forest-700 flex items-center justify-center transition-colors"
                  aria-label="Rețea socială"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-forest-300 hover:text-beige-50 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-forest-800 flex flex-col sm:flex-row justify-between gap-4 text-sm text-forest-400">
          <p>© {new Date().getFullYear()} TrailNest. Toate drepturile rezervate.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-beige-100 transition-colors">
              Confidențialitate
            </a>
            <a href="#" className="hover:text-beige-100 transition-colors">
              Termeni
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
