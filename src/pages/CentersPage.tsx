import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { centers } from '@/data/centers';
import { MapPin, Phone, Clock, Siren, Navigation } from 'lucide-react';

const CentersPage: React.FC = () => {
  const { t, lang } = useLanguage();

  return (
    <Layout>
      <section className="page-hero">
        <div className="container-hospital">
          <h1>{t('Nos centres', 'Our Centers')}</h1>
          <p>{t('Deux centres de soins à Kinshasa pour répondre à vos besoins.', 'Two care centers in Kinshasa to meet your needs.')}</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-hospital">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {centers.map((center) => (
              <div key={center.id} className="card-base overflow-hidden">
                <div className="aspect-[2/1] overflow-hidden bg-muted relative flex items-center justify-center">
                  <MapPin className="h-16 w-16 text-muted-foreground/20" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    {center.labelFr && (
                      <span className="text-xs font-semibold bg-primary text-primary-foreground px-3 py-1 rounded-full">
                        {lang === 'fr' ? center.labelFr : center.labelEn}
                      </span>
                    )}
                    {center.emergency && (
                      <span className="text-xs font-semibold bg-emergency text-emergency-foreground px-3 py-1 rounded-full flex items-center gap-1">
                        <Siren className="h-3 w-3" />24h/24
                      </span>
                    )}
                  </div>
                </div>
                <div className="p-6 lg:p-7">
                  <h2 className="font-heading font-bold text-foreground text-xl mb-2">{lang === 'fr' ? center.nameFr : center.nameEn}</h2>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{lang === 'fr' ? center.descFr : center.descEn}</p>
                  <div className="space-y-2.5 text-sm text-muted-foreground mb-6">
                    <div className="flex items-start gap-2.5"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-primary" />{center.address}</div>
                    <div className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0 text-primary" /><a href={`tel:${center.phone.replace(/\s/g, '')}`} className="hover:text-primary font-medium">{center.phone}</a></div>
                    <div className="flex items-start gap-2.5"><Clock className="h-4 w-4 shrink-0 mt-0.5 text-primary" /><span className="whitespace-pre-line">{lang === 'fr' ? center.hoursFr : center.hoursEn}</span></div>
                  </div>
                  <div className="flex gap-3">
                    <Link to={`/centers/${center.id}`} className="flex-1"><Button className="w-full">{t('Voir détails', 'View Details')}</Button></Link>
                    {center.mapsUrl && (
                      <a href={center.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button variant="outline" className="w-full gap-1.5"><Navigation className="h-4 w-4" />{t('Itinéraire', 'Directions')}</Button>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CentersPage;
