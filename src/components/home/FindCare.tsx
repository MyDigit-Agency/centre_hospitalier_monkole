import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Search, Stethoscope, UserRound, MapPin } from 'lucide-react';

const FindCare: React.FC = () => {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');

  return (
    <section className="section-padding" style={{ background: 'var(--section-gradient)' }}>
      <div className="container-hospital">
        <div className="section-header">
          <h2>{t('Trouvez vos soins rapidement', 'Find Care Fast')}</h2>
          <p>{t('Recherchez un service, un médecin ou un centre.', 'Search for a service, doctor, or center.')}</p>
        </div>
        <div className="max-w-2xl mx-auto mb-10">
          <div className="flex items-center gap-3 bg-card border border-border rounded-xl px-6 py-4 shadow-sm focus-within:ring-2 focus-within:ring-ring focus-within:border-primary transition-all">
            <Search className="h-5 w-5 text-muted-foreground shrink-0" />
            <input
              type="text"
              placeholder={t('Ex: pédiatrie, Dr. Mukendi, imagerie...', 'E.g. pediatrics, Dr. Mukendi, imaging...')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-base"
            />
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {[
            { to: '/services', icon: Stethoscope, fr: 'Parcourir les services', en: 'Browse Services' },
            { to: '/doctors', icon: UserRound, fr: 'Trouver un médecin', en: 'Find a Doctor' },
            { to: '/centers', icon: MapPin, fr: 'Voir les centres', en: 'View Centers' },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-sm transition-all text-sm font-semibold text-foreground"
            >
              <item.icon className="h-4 w-4 text-primary" />
              {t(item.fr, item.en)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FindCare;
