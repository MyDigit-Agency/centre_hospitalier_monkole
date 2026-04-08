import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Search, X } from 'lucide-react';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { centers } from '@/data/centers';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return { services: [], doctors: [], centers: [] };
    const q = query.toLowerCase();
    return {
      services: services.filter(s =>
        (lang === 'fr' ? s.nameFr : s.nameEn).toLowerCase().includes(q) ||
        (lang === 'fr' ? s.descFr : s.descEn).toLowerCase().includes(q)
      ).slice(0, 4),
      doctors: doctors.filter(d =>
        (lang === 'fr' ? d.nameFr : d.nameEn).toLowerCase().includes(q) ||
        (lang === 'fr' ? d.specialty : d.specialtyEn).toLowerCase().includes(q)
      ).slice(0, 4),
      centers: centers.filter(c =>
        (lang === 'fr' ? c.nameFr : c.nameEn).toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [query, lang]);

  const hasResults = results.services.length > 0 || results.doctors.length > 0 || results.centers.length > 0;

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-foreground/40 backdrop-blur-sm" onClick={onClose}>
      <div className="container-hospital pt-24 md:pt-32" onClick={(e) => e.stopPropagation()}>
        <div className="bg-card rounded-xl shadow-2xl max-w-2xl mx-auto overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
            <Search className="h-5 w-5 text-muted-foreground shrink-0" />
            <input
              autoFocus
              type="text"
              placeholder={t('Rechercher un service, médecin, centre...', 'Search for a service, doctor, center...')}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
            />
            <button onClick={onClose} className="p-1 hover:bg-accent/50 rounded-md transition-colors">
              <X className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>

          {query.trim() && (
            <div className="max-h-96 overflow-y-auto p-4 space-y-4">
              {!hasResults && (
                <p className="text-sm text-muted-foreground text-center py-8">
                  {t('Aucun résultat trouvé.', 'No results found.')}
                </p>
              )}

              {results.services.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    {t('Services', 'Services')}
                  </h3>
                  {results.services.map((s) => (
                    <Link
                      key={s.id}
                      to={`/services/${s.id}`}
                      onClick={onClose}
                      className="block px-3 py-2.5 rounded-md hover:bg-accent/50 transition-colors"
                    >
                      <div className="text-sm font-medium text-foreground">{lang === 'fr' ? s.nameFr : s.nameEn}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{(lang === 'fr' ? s.descFr : s.descEn).slice(0, 80)}...</div>
                    </Link>
                  ))}
                </div>
              )}

              {results.doctors.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    {t('Médecins', 'Doctors')}
                  </h3>
                  {results.doctors.map((d) => (
                    <Link
                      key={d.id}
                      to={`/doctors/${d.id}`}
                      onClick={onClose}
                      className="block px-3 py-2.5 rounded-md hover:bg-accent/50 transition-colors"
                    >
                      <div className="text-sm font-medium text-foreground">{lang === 'fr' ? d.nameFr : d.nameEn}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{lang === 'fr' ? d.specialty : d.specialtyEn}</div>
                    </Link>
                  ))}
                </div>
              )}

              {results.centers.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    {t('Centres', 'Centers')}
                  </h3>
                  {results.centers.map((c) => (
                    <Link
                      key={c.id}
                      to={`/centers/${c.id}`}
                      onClick={onClose}
                      className="block px-3 py-2.5 rounded-md hover:bg-accent/50 transition-colors"
                    >
                      <div className="text-sm font-medium text-foreground">{lang === 'fr' ? c.nameFr : c.nameEn}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{c.address}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;
