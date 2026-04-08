import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Phone, CalendarPlus, MessageCircle, ArrowRight } from 'lucide-react';

const FinalCTA: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28" style={{ background: 'var(--section-gradient)' }}>
      <div className="container-hospital text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4 max-w-2xl mx-auto leading-tight">
          {t('Besoin d\'aide pour trouver le bon service ?', 'Need help finding the right service?')}
        </h2>
        <p className="text-muted-foreground mb-10 max-w-lg mx-auto text-base md:text-lg">
          {t(
            'Notre équipe est à votre disposition pour vous orienter vers le service adapté à vos besoins.',
            'Our team is available to guide you to the right service for your needs.'
          )}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/appointments">
            <Button size="lg" className="gap-2 bg-cta hover:bg-cta/90 text-cta-foreground px-8 py-6 text-base shadow-lg">
              <CalendarPlus className="h-5 w-5" />
              {t('Prendre rendez-vous', 'Book Appointment')}
            </Button>
          </Link>
          <a href="tel:0890000012">
            <Button size="lg" variant="outline" className="gap-2 px-8 py-6 text-base">
              <Phone className="h-5 w-5" />
              {t('Appeler maintenant', 'Call Now')}
            </Button>
          </a>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="gap-2 px-8 py-6 text-base">
              <MessageCircle className="h-5 w-5" />
              {t('Nous contacter', 'Contact Us')}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
