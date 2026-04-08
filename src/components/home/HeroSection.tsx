import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Phone, Siren, ArrowRight, Shield, Clock, Users } from 'lucide-react';
import heroImage from '@/assets/hero-hospital.jpg';

const HeroSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-foreground min-h-[540px] md:min-h-[620px] flex items-center">
      <div className="absolute inset-0">
        <img src={heroImage} alt={t('Centre Hospitalier Monkole', 'Centre Hospitalier Monkole')} className="w-full h-full object-cover opacity-35" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/30" />
      </div>
      <div className="relative container-hospital py-20 md:py-28 lg:py-36">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-success/20 text-primary-foreground border border-primary-foreground/15 rounded-full px-4 py-1.5 mb-8 text-sm font-medium backdrop-blur-sm">
            <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
            {t('Urgences ouvertes 24h/24', 'Emergency open 24/7')}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-heading font-extrabold text-primary-foreground leading-[1.1] mb-3 tracking-tight">
            Centre Hospitalier<br />Monkole
          </h1>
          <p className="text-sm font-medium text-primary-foreground/50 uppercase tracking-widest mb-6">
            CECFOR — asbl
          </p>
          <p className="text-lg md:text-xl text-primary-foreground/75 mb-10 leading-relaxed max-w-lg">
            {t(
              'Des soins d\'excellence pour vous et votre famille. Centre hospitalier de référence à Kinshasa, au service de votre santé avec compétence et humanité.',
              'Excellence in care for you and your family. A leading hospital center in Kinshasa, serving your health with competence and compassion.'
            )}
          </p>
          <div className="flex flex-wrap gap-3 mb-12">
            <Link to="/appointments">
              <Button size="lg" className="text-base px-8 py-6 bg-cta hover:bg-cta/90 text-cta-foreground gap-2 shadow-lg">
                {t('Prendre rendez-vous', 'Book Appointment')}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="text-base px-8 py-6 border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground backdrop-blur-sm">
                {t('Voir les services', 'View Services')}
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-8 text-primary-foreground/60 text-sm">
            <a href="tel:0890000012" className="flex items-center gap-2 hover:text-primary-foreground transition-colors font-medium">
              <Phone className="h-4 w-4" />
              0890 000 012
            </a>
            <Link to="/emergency" className="flex items-center gap-2 text-emergency hover:opacity-80 transition-opacity font-semibold">
              <Siren className="h-4 w-4" />
              {t('Accès urgences', 'Emergency Access')}
            </Link>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-foreground/60 backdrop-blur-md border-t border-primary-foreground/10">
        <div className="container-hospital py-4">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-primary-foreground/60 text-sm">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-success" />
              <span>{t('Hôpital de référence', 'Leading Hospital')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-success" />
              <span>{t('Urgences 24h/24', 'Emergency 24/7')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-success" />
              <span>{t('2 centres à Kinshasa', '2 centers in Kinshasa')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
