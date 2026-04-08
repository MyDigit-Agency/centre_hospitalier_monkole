import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { services } from '@/data/services';
import { centers } from '@/data/centers';
import { Search, Baby, Heart, FlaskConical, ScanLine, Stethoscope, Activity, Eye, Smile, HeartPulse, Siren, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Siren, Baby, Heart, FlaskConical, ScanLine, Stethoscope, Activity, Eye, Smile, HeartPulse,
};

const ServicesPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const categories = [
    { value: 'all', fr: 'Tous', en: 'All' },
    { value: 'urgence', fr: 'Urgences', en: 'Emergency' },
    { value: 'specialite', fr: 'Spécialités', en: 'Specialties' },
    { value: 'diagnostic', fr: 'Diagnostic', en: 'Diagnostic' },
  ];

  const getCenterShort = (centerId: string) => {
    const center = centers.find(c => c.id === centerId);
    if (!center) return '';
    return centerId === 'chme-mont-ngafula' ? 'CHME' : (lang === 'fr' ? 'Centre Médical Gombe' : 'Gombe Medical Center');
  };

  const filtered = useMemo(() => {
    return services.filter((s) => {
      const matchQuery = !query || (lang === 'fr' ? s.nameFr : s.nameEn).toLowerCase().includes(query.toLowerCase());
      const matchCat = category === 'all' || s.category === category;
      return matchQuery && matchCat;
    });
  }, [query, category, lang]);

  return (
    <Layout>
      <section className="page-hero">
        <div className="container-hospital">
          <h1>{t('Nos services médicaux', 'Our Medical Services')}</h1>
          <p>{t('Découvrez l\'ensemble de nos services pour répondre à vos besoins de santé.', 'Discover all our services to meet your health needs.')}</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-hospital">
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="flex-1 flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-ring focus-within:border-primary transition-all">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input type="text" placeholder={t('Rechercher un service...', 'Search a service...')} value={query} onChange={(e) => setQuery(e.target.value)} className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((c) => (
                <button key={c.value} onClick={() => setCategory(c.value)} className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${category === c.value ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-foreground hover:bg-accent/50'}`}>
                  {t(c.fr, c.en)}
                </button>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((service) => {
              const IconComp = iconMap[service.icon] || Stethoscope;
              return (
                <div key={service.id} className="card-base p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-xl bg-accent text-accent-foreground">
                      <IconComp className="h-5 w-5" />
                    </div>
                    <span className="text-xs text-muted-foreground font-medium bg-muted px-2.5 py-1 rounded-full">{getCenterShort(service.center)}</span>
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2">{lang === 'fr' ? service.nameFr : service.nameEn}</h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{lang === 'fr' ? service.descFr : service.descEn}</p>
                  <div className="flex gap-2">
                    <Link to={`/services/${service.id}`}><Button variant="outline" size="sm">{t('Détails', 'Details')}</Button></Link>
                    <Link to="/appointments"><Button size="sm" className="bg-cta hover:bg-cta/90 text-cta-foreground">{t('Rendez-vous', 'Book')}</Button></Link>
                  </div>
                </div>
              );
            })}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">{t('Aucun service trouvé.', 'No service found.')}</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ServicesPage;
