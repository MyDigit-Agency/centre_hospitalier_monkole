import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { centers } from '@/data/centers';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { ChevronRight, MapPin, Phone, Clock, Mail, Siren, Navigation, CalendarPlus, ArrowRight } from 'lucide-react';

const CenterDetail: React.FC = () => {
  const { id } = useParams();
  const { t, lang } = useLanguage();
  const center = centers.find((c) => c.id === id);

  if (!center) {
    return <Layout><div className="container-hospital section-padding text-center"><h1 className="text-2xl font-heading font-bold">{t('Centre non trouvé', 'Center not found')}</h1><Link to="/centers" className="text-primary mt-4 inline-block">{t('Retour aux centres', 'Back to centers')}</Link></div></Layout>;
  }

  const centerServices = services.filter((s) => s.center === center.id);
  const centerDoctors = doctors.filter((d) => d.center === center.id);

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="container-hospital">
          <nav className="flex items-center gap-2 text-sm text-primary-foreground/50 mb-5">
            <Link to="/" className="hover:text-primary-foreground">{t('Accueil', 'Home')}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/centers" className="hover:text-primary-foreground">{t('Centres', 'Centers')}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-primary-foreground font-medium">{lang === 'fr' ? center.nameFr : center.nameEn}</span>
          </nav>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold">{lang === 'fr' ? center.nameFr : center.nameEn}</h1>
            {center.emergency && (
              <span className="text-xs font-semibold bg-emergency text-emergency-foreground px-3 py-1.5 rounded-full flex items-center gap-1">
                <Siren className="h-3.5 w-3.5" />24h/24
              </span>
            )}
          </div>
          {center.labelFr && (
            <p className="text-primary-foreground/60 mt-2 font-medium">{lang === 'fr' ? center.labelFr : center.labelEn}</p>
          )}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-hospital">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-12">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-4">{t('À propos', 'About')}</h2>
                <p className="text-muted-foreground leading-relaxed text-base">{lang === 'fr' ? center.descFr : center.descEn}</p>
              </div>
              {centerServices.length > 0 && (
                <div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-5">{t('Services disponibles', 'Available Services')}</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {centerServices.map((s) => (
                      <Link key={s.id} to={`/services/${s.id}`} className="card-base p-4 group block">
                        <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors flex items-center gap-1">{lang === 'fr' ? s.nameFr : s.nameEn} <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" /></h4>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              {centerDoctors.length > 0 && (
                <div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-5">{t('Médecins', 'Doctors')}</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {centerDoctors.map((d) => (
                      <Link key={d.id} to={`/doctors/${d.id}`} className="card-base p-4 group block">
                        <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">{lang === 'fr' ? d.nameFr : d.nameEn}</h4>
                        <p className="text-xs text-primary font-medium mt-0.5">{lang === 'fr' ? d.specialty : d.specialtyEn}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="space-y-5">
              <div className="card-base p-6">
                <h3 className="font-heading font-bold text-foreground mb-5">{t('Informations', 'Information')}</h3>
                <div className="space-y-3.5 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2.5"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-primary" />{center.address}</div>
                  <div className="flex items-center gap-2.5"><Phone className="h-4 w-4 shrink-0 text-primary" /><a href={`tel:${center.phone.replace(/\s/g, '')}`} className="font-medium hover:text-primary">{center.phone}</a></div>
                  <div className="flex items-center gap-2.5"><Mail className="h-4 w-4 shrink-0 text-primary" /><a href={`mailto:${center.email}`} className="hover:text-primary">{center.email}</a></div>
                  <div className="flex items-start gap-2.5"><Clock className="h-4 w-4 shrink-0 text-primary mt-0.5" /><span className="whitespace-pre-line">{lang === 'fr' ? center.hoursFr : center.hoursEn}</span></div>
                  {center.emergency && <div className="flex items-center gap-2.5 p-3 rounded-lg bg-emergency/5 border border-emergency/15"><Siren className="h-4 w-4 shrink-0 text-emergency" /><span className="font-semibold text-emergency text-xs">{t('Urgences 24h/24', '24/7 Emergency')}</span></div>}
                </div>
              </div>
              <div className="space-y-3">
                <Link to="/appointments"><Button className="w-full gap-2 bg-cta hover:bg-cta/90 text-cta-foreground"><CalendarPlus className="h-4 w-4" />{t('Prendre rendez-vous', 'Book Appointment')}</Button></Link>
                {center.mapsUrl && (
                  <a href={center.mapsUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full gap-1.5"><Navigation className="h-4 w-4" />{t('Itinéraire', 'Directions')}</Button>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CenterDetail;
