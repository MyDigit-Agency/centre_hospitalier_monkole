import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Phone, CalendarPlus, Siren } from 'lucide-react';

const MobileActions: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-card border-t border-border safe-area-bottom">
      <div className="grid grid-cols-3 divide-x divide-border">
        <a
          href="tel:0890000012"
          className="flex flex-col items-center gap-1 py-3 text-foreground hover:bg-accent/50 transition-colors"
        >
          <Phone className="h-5 w-5" />
          <span className="text-xs font-medium">{t('Appeler', 'Call')}</span>
        </a>
        <Link
          to="/appointments"
          className="flex flex-col items-center gap-1 py-3 text-cta hover:bg-accent/50 transition-colors"
        >
          <CalendarPlus className="h-5 w-5" />
          <span className="text-xs font-medium">{t('RDV', 'Book')}</span>
        </Link>
        <Link
          to="/emergency"
          className="flex flex-col items-center gap-1 py-3 text-emergency hover:bg-emergency/10 transition-colors"
        >
          <Siren className="h-5 w-5" />
          <span className="text-xs font-medium">{t('Urgences', 'Emergency')}</span>
        </Link>
      </div>
    </div>
  );
};

export default MobileActions;
