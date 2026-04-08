import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { services } from '@/data/services';
import { doctors } from '@/data/doctors';
import { centers } from '@/data/centers';
import { ChevronRight, Phone, Mail, CalendarPlus, ArrowRight } from 'lucide-react';

const ServiceDetail: React.FC = () => {
  const { id } = useParams();
  const { t, lang } = useLanguage();
  const service = services.find((s) => s.id === id);

  if (!service) {
    return <Layout><div className="container-hospital section-padding text-center"><h1 className="text-2xl font-heading font-bold">{t('Service non trouvé', 'Service not found')}</h1><Link to="/services" className="text-primary mt-4 inline-block">{t('Retour aux services', 'Back to services')}</Link></div></Layout>;
  }

  const center = centers.find(c => c.id === service.center);
  const relatedDoctors = doctors.filter((d) => d.center === service.center).slice(0, 3);
  const relatedServices = services.filter((s) => s.id !== service.id && s.category === service.category).slice(0, 4);

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="container-hospital">
          <nav className="flex items-center gap-2 text-sm text-primary-foreground/50 mb-5">
            <Link to="/" className="hover:text-primary-foreground">{t('Accueil', 'Home')}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/services" className="hover:text-primary-foreground">{t('Services', 'Services')}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-primary-foreground font-medium">{lang === 'fr' ? service.nameFr : service.nameEn}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-extrabold mb-3">{lang === 'fr' ? service.nameFr : service.nameEn}</h1>
          <p className="text-primary-foreground/75 max-w-xl text-lg">{lang === 'fr' ? service.descFr : service.descEn}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-hospital">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-12">
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-4">{t('À propos de ce service', 'About This Service')}</h2>
                <p className="text-muted-foreground leading-relaxed text-base">{lang === 'fr' ? service.descFr : service.descEn} {t('Notre équipe de spécialistes offre une prise en charge complète et personnalisée pour chaque patient.', 'Our team of specialists provides comprehensive and personalized care for every patient.')}</p>
              </div>
              <div>
                <h2 className="text-xl font-heading font-bold text-foreground mb-4">{t('À qui s\'adresse ce service ?', 'Who Is This Service For?')}</h2>
                <p className="text-muted-foreground leading-relaxed text-base">{t('Ce service est destiné à tous les patients nécessitant une consultation ou un suivi spécialisé. N\'hésitez pas à nous contacter pour déterminer si ce service correspond à vos besoins.', 'This service is intended for all patients requiring a specialized consultation or follow-up. Feel free to contact us to determine if this service meets your needs.')}</p>
              </div>
              {relatedDoctors.length > 0 && (
                <div>
                  <h2 className="text-xl font-heading font-bold text-foreground mb-5">{t('Médecins associés', 'Associated Doctors')}</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {relatedDoctors.map((d) => (
                      <Link key={d.id} to={`/doctors/${d.id}`} className="card-base p-5 group block">
                        <h4 className="font-heading font-bold text-foreground group-hover:text-primary transition-colors">{lang === 'fr' ? d.nameFr : d.nameEn}</h4>
                        <p className="text-sm text-primary font-medium mt-1">{lang === 'fr' ? d.specialty : d.specialtyEn}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="space-y-5">
              <div className="card-base p-6">
                <h3 className="font-heading font-bold text-foreground mb-4">{t('Prendre rendez-vous', 'Book Appointment')}</h3>
                <p className="text-sm text-muted-foreground mb-5">{t('Prenez rendez-vous pour une consultation dans ce service.', 'Book an appointment for a consultation in this service.')}</p>
                <Link to="/appointments"><Button className="w-full gap-2 bg-cta hover:bg-cta/90 text-cta-foreground"><CalendarPlus className="h-4 w-4" />{t('Prendre rendez-vous', 'Book Appointment')}</Button></Link>
              </div>
              <div className="card-base p-6">
                <h3 className="font-heading font-bold text-foreground mb-4">{t('Contact', 'Contact')}</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /><a href={`tel:${center?.phone.replace(/\s/g, '')}`} className="hover:text-primary font-medium">{center?.phone || '0890 000 012'}</a></div>
                  <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /><a href={`mailto:${center?.email}`} className="hover:text-primary">{center?.email || 'info@monkole.cd'}</a></div>
                </div>
              </div>
              {relatedServices.length > 0 && (
                <div className="card-base p-6">
                  <h3 className="font-heading font-bold text-foreground mb-4">{t('Services associés', 'Related Services')}</h3>
                  <ul className="space-y-2.5">
                    {relatedServices.map((s) => (
                      <li key={s.id}><Link to={`/services/${s.id}`} className="text-sm text-primary hover:underline font-medium flex items-center gap-1">{lang === 'fr' ? s.nameFr : s.nameEn} <ArrowRight className="h-3 w-3" /></Link></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetail;
