import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { doctors } from '@/data/doctors';
import { centers } from '@/data/centers';
import { ChevronRight, MapPin, Globe, CalendarPlus, UserCircle, ArrowRight } from 'lucide-react';

const DoctorProfile: React.FC = () => {
  const { id } = useParams();
  const { t, lang } = useLanguage();
  const doctor = doctors.find((d) => d.id === id);

  if (!doctor) {
    return <Layout><div className="container-hospital section-padding text-center"><h1 className="text-2xl font-heading font-bold">{t('Médecin non trouvé', 'Doctor not found')}</h1><Link to="/doctors" className="text-primary mt-4 inline-block">{t('Retour aux médecins', 'Back to doctors')}</Link></div></Layout>;
  }

  const center = centers.find(c => c.id === doctor.center);
  const centerName = center ? (doctor.center === 'chme-mont-ngafula' ? 'CHME — Mont Ngafula' : (lang === 'fr' ? 'Centre Médical — Gombe' : 'Medical Center — Gombe')) : '';
  const relatedDoctors = doctors.filter((d) => d.id !== doctor.id && d.specialty === doctor.specialty).slice(0, 3);

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-10 md:py-14">
        <div className="container-hospital">
          <nav className="flex items-center gap-2 text-sm text-primary-foreground/50 mb-4">
            <Link to="/" className="hover:text-primary-foreground">{t('Accueil', 'Home')}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/doctors" className="hover:text-primary-foreground">{t('Médecins', 'Doctors')}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-primary-foreground font-medium">{lang === 'fr' ? doctor.nameFr : doctor.nameEn}</span>
          </nav>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-hospital">
          <div className="grid lg:grid-cols-3 gap-10 lg:gap-12">
            <div className="lg:col-span-2">
              <div className="flex flex-col sm:flex-row gap-6 mb-10">
                <div className="w-36 h-36 rounded-2xl overflow-hidden bg-muted shrink-0 flex items-center justify-center">
                  <UserCircle className="h-20 w-20 text-muted-foreground/30" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-heading font-extrabold text-foreground mb-2">{lang === 'fr' ? doctor.nameFr : doctor.nameEn}</h1>
                  <p className="text-lg text-primary font-semibold mb-3">{lang === 'fr' ? doctor.specialty : doctor.specialtyEn}</p>
                  <div className="space-y-1.5">
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />{centerName}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-2"><Globe className="h-4 w-4 text-primary" />{doctor.languages.join(', ')}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <h2 className="text-lg font-heading font-bold text-foreground mb-3">{t('Biographie', 'Biography')}</h2>
                  <p className="text-muted-foreground leading-relaxed text-base">{lang === 'fr' ? doctor.bioFr : doctor.bioEn}</p>
                </div>
                <div>
                  <h2 className="text-lg font-heading font-bold text-foreground mb-4">{t('Domaines d\'expertise', 'Areas of Expertise')}</h2>
                  <div className="flex flex-wrap gap-2">
                    {(lang === 'fr' ? doctor.expertiseFr : doctor.expertiseEn).map((e) => (
                      <span key={e} className="px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-semibold">{e}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h2 className="text-lg font-heading font-bold text-foreground mb-3">{t('Qualifications', 'Qualifications')}</h2>
                  <ul className="space-y-2">
                    {doctor.qualifications.map((q) => (
                      <li key={q} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="space-y-5">
              <div className="card-base p-6">
                <h3 className="font-heading font-bold text-foreground mb-4">{t('Prendre rendez-vous', 'Book Appointment')}</h3>
                <p className="text-sm text-muted-foreground mb-5">{t('Consultez ce médecin en prenant rendez-vous en ligne.', 'See this doctor by booking an appointment online.')}</p>
                <Link to="/appointments"><Button className="w-full gap-2 bg-cta hover:bg-cta/90 text-cta-foreground"><CalendarPlus className="h-4 w-4" />{t('Prendre rendez-vous', 'Book Appointment')}</Button></Link>
              </div>
              {relatedDoctors.length > 0 && (
                <div className="card-base p-6">
                  <h3 className="font-heading font-bold text-foreground mb-4">{t('Autres médecins', 'Other Doctors')}</h3>
                  <ul className="space-y-3.5">
                    {relatedDoctors.map((d) => (
                      <li key={d.id}>
                        <Link to={`/doctors/${d.id}`} className="text-sm text-primary hover:underline font-semibold flex items-center gap-1">{lang === 'fr' ? d.nameFr : d.nameEn} <ArrowRight className="h-3 w-3" /></Link>
                        <p className="text-xs text-muted-foreground mt-0.5">{lang === 'fr' ? d.specialty : d.specialtyEn}</p>
                      </li>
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

export default DoctorProfile;
