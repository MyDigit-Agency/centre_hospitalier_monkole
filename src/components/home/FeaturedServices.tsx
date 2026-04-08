import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { services } from '@/data/services';
import { centers } from '@/data/centers';
import { Baby, Heart, FlaskConical, ScanLine, Stethoscope, Activity, Eye, Smile, HeartPulse, Siren, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Siren, Baby, Heart, FlaskConical, ScanLine, Stethoscope, Activity, Eye, Smile, HeartPulse,
};

const FeaturedServices: React.FC = () => {
  const { t, lang } = useLanguage();
  const featured = services.slice(0, 8);

  const getCenterName = (centerId: string) => {
    const center = centers.find(c => c.id === centerId);
    return center ? (lang === 'fr' ? center.nameFr : center.nameEn) : '';
  };

  return (
    <section className="section-padding bg-card">
      <div className="container-hospital">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
              {t('Nos services médicaux', 'Our Medical Services')}
            </h2>
            <p className="text-muted-foreground max-w-lg text-base md:text-lg">
              {t('Une offre complète de soins pour répondre à tous vos besoins de santé.', 'A complete range of care to meet all your health needs.')}
            </p>
          </div>
          <Link to="/services">
            <Button variant="outline" className="gap-2">{t('Tous les services', 'All Services')} <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((service) => {
            const IconComp = iconMap[service.icon] || Stethoscope;
            return (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="group card-base p-6 block"
              >
                <div className="p-3 rounded-xl bg-accent text-accent-foreground w-fit mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <IconComp className="h-5 w-5" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {lang === 'fr' ? service.nameFr : service.nameEn}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed line-clamp-3">
                  {lang === 'fr' ? service.descFr : service.descEn}
                </p>
                <span className="text-xs text-primary font-medium flex items-center gap-1 mt-auto">
                  {t('En savoir plus', 'Learn more')} <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
