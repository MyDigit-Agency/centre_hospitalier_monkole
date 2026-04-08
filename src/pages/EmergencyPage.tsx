import React from 'react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Phone, MapPin, Clock, Siren, Navigation, AlertTriangle } from 'lucide-react';

const EmergencyPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <Layout>
      <section className="bg-emergency text-emergency-foreground py-16 md:py-24">
        <div className="container-hospital text-center">
          <div className="mx-auto w-20 h-20 rounded-full bg-emergency-foreground/20 flex items-center justify-center mb-6">
            <Siren className="h-10 w-10" />
          </div>
          <h1 className="text-3xl md:text-5xl font-heading font-extrabold mb-4">{t('Service des Urgences', 'Emergency Department')}</h1>
          <p className="text-xl text-emergency-foreground/90 mb-8 max-w-xl mx-auto">{t('Disponible 24 heures sur 24, 7 jours sur 7', 'Available 24 hours a day, 7 days a week')}</p>
          <a href="tel:0890000012">
            <Button size="lg" className="bg-emergency-foreground text-emergency hover:bg-emergency-foreground/90 text-lg px-10 py-7 gap-3 shadow-lg">
              <Phone className="h-6 w-6" />
              0890 000 012
            </Button>
          </a>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-hospital max-w-3xl mx-auto">
          <div className="space-y-10">
            <div>
              <h2 className="text-xl font-heading font-bold text-foreground mb-5 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-emergency" />
                {t('Que faire en cas d\'urgence ?', 'What to Do in an Emergency?')}
              </h2>
              <div className="space-y-3 text-muted-foreground leading-relaxed">
                <p className="flex items-start gap-3"><span className="font-bold text-foreground shrink-0">1.</span>{t('Appelez immédiatement le numéro d\'urgence : 0890 000 012', 'Immediately call the emergency number: 0890 000 012')}</p>
                <p className="flex items-start gap-3"><span className="font-bold text-foreground shrink-0">2.</span>{t('Décrivez clairement la situation et les symptômes', 'Clearly describe the situation and symptoms')}</p>
                <p className="flex items-start gap-3"><span className="font-bold text-foreground shrink-0">3.</span>{t('Suivez les instructions données par notre personnel', 'Follow the instructions given by our staff')}</p>
                <p className="flex items-start gap-3"><span className="font-bold text-foreground shrink-0">4.</span>{t('Rendez-vous directement au Centre Hospitalier Mère et Enfant (CHME)', 'Go directly to the Mother and Child Hospital Center (CHME)')}</p>
              </div>
            </div>

            <div className="card-base p-7">
              <h2 className="text-xl font-heading font-bold text-foreground mb-5">{t('Localisation des urgences', 'Emergency Location')}</h2>
              <p className="text-sm font-semibold text-primary mb-4">{t('Centre Hospitalier Mère et Enfant (CHME)', 'Mother and Child Hospital Center (CHME)')}</p>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-start gap-2.5"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-emergency" />10, Avenue Monkole, Mont Ngafula, Kinshasa</div>
                <div className="flex items-center gap-2.5"><Clock className="h-4 w-4 shrink-0 text-emergency" />{t('Ouvert 24h/24, 7j/7', 'Open 24/7')}</div>
                <div className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0 text-emergency" />0890 000 012</div>
              </div>
              <div className="mt-5 flex gap-3">
                <a href="tel:0890000012"><Button className="gap-2 bg-emergency hover:bg-emergency/90 text-emergency-foreground"><Phone className="h-4 w-4" />{t('Appeler', 'Call')}</Button></a>
                <a href="https://www.google.com/maps/place/C.h.+Monkole/data=!4m2!3m1!1s0x0:0x9b86567f41aa36c5" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="gap-2"><Navigation className="h-4 w-4" />{t('Itinéraire', 'Directions')}</Button>
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-heading font-bold text-foreground mb-5">{t('Quand venir aux urgences ?', 'When to Come to the Emergency?')}</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { fr: 'Douleur thoracique ou difficulté respiratoire', en: 'Chest pain or breathing difficulty' },
                  { fr: 'Perte de conscience', en: 'Loss of consciousness' },
                  { fr: 'Saignement important', en: 'Significant bleeding' },
                  { fr: 'Accident ou traumatisme grave', en: 'Serious accident or trauma' },
                  { fr: 'Fièvre très élevée (surtout chez les enfants)', en: 'Very high fever (especially in children)' },
                  { fr: 'Réaction allergique sévère', en: 'Severe allergic reaction' },
                  { fr: 'Convulsions', en: 'Seizures' },
                  { fr: 'Douleurs abdominales aiguës', en: 'Acute abdominal pain' },
                ].map((item) => (
                  <div key={item.fr} className="flex items-start gap-2.5 p-3 rounded-lg bg-emergency/5 border border-emergency/10">
                    <span className="text-emergency font-bold mt-0.5">•</span>
                    <span className="text-sm text-foreground">{t(item.fr, item.en)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default EmergencyPage;
