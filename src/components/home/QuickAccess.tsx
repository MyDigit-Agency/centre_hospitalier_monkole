import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Siren, Baby, Heart, FlaskConical, ScanLine, Stethoscope, MapPin, Phone } from 'lucide-react';

const items = [
  { icon: Siren, fr: 'Urgences', en: 'Emergency', href: '/emergency', accent: true },
  { icon: Baby, fr: 'Maternité', en: 'Maternity', href: '/services/maternite', accent: false },
  { icon: Heart, fr: 'Pédiatrie', en: 'Pediatrics', href: '/services/pediatrie', accent: false },
  { icon: FlaskConical, fr: 'Laboratoire', en: 'Laboratory', href: '/services/laboratoire', accent: false },
  { icon: ScanLine, fr: 'Imagerie Médicale', en: 'Medical Imaging', href: '/services/imagerie', accent: false },
  { icon: Stethoscope, fr: 'Consultations', en: 'Consultations', href: '/services', accent: false },
  { icon: MapPin, fr: 'Nos centres', en: 'Our Centers', href: '/centers', accent: false },
  { icon: Phone, fr: 'Contact', en: 'Contact', href: '/contact', accent: false },
];

const QuickAccess: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding-sm bg-card relative -mt-1">
      <div className="container-hospital">
        <div className="section-header">
          <h2>{t('Accès rapide', 'Quick Access')}</h2>
          <p>{t('Trouvez rapidement le service dont vous avez besoin.', 'Quickly find the service you need.')}</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
          {items.map((item) => (
            <Link
              key={item.fr}
              to={item.href}
              className={`group flex flex-col items-center gap-3 p-5 md:p-6 rounded-xl border transition-all text-center ${
                item.accent
                  ? 'border-emergency/20 bg-emergency/5 hover:bg-emergency/10 hover:border-emergency/40'
                  : 'border-border bg-card hover:border-primary/30 hover:shadow-md'
              }`}
            >
              <div className={`p-3 rounded-xl group-hover:scale-110 transition-transform ${
                item.accent
                  ? 'bg-emergency/10 text-emergency'
                  : 'bg-accent text-primary'
              }`}>
                <item.icon className="h-6 w-6" />
              </div>
              <span className={`text-sm font-semibold ${item.accent ? 'text-emergency' : 'text-foreground'}`}>
                {t(item.fr, item.en)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuickAccess;
