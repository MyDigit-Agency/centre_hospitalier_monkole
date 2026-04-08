import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { doctors } from '@/data/doctors';
import { centers } from '@/data/centers';
import { MapPin, ArrowRight, UserCircle } from 'lucide-react';

const FeaturedDoctors: React.FC = () => {
  const { t, lang } = useLanguage();
  const featured = doctors.slice(0, 4);

  const getCenterShort = (centerId: string) => {
    const center = centers.find(c => c.id === centerId);
    if (!center) return '';
    if (centerId === 'chme-mont-ngafula') return 'CHME — Mont Ngafula';
    return lang === 'fr' ? 'Centre Médical — Gombe' : 'Medical Center — Gombe';
  };

  return (
    <section className="section-padding" style={{ background: 'var(--section-gradient)' }}>
      <div className="container-hospital">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
              {t('Notre équipe médicale', 'Our Medical Team')}
            </h2>
            <p className="text-muted-foreground max-w-lg text-base md:text-lg">
              {t('Des professionnels expérimentés et dévoués à votre santé.', 'Experienced professionals dedicated to your health.')}
            </p>
          </div>
          <Link to="/doctors">
            <Button variant="outline" className="gap-2">{t('Tous les médecins', 'All Doctors')} <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((doctor) => (
            <div key={doctor.id} className="group card-base overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden bg-muted flex items-center justify-center">
                <UserCircle className="h-20 w-20 text-muted-foreground/30" />
              </div>
              <div className="p-5">
                <h3 className="font-heading font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {lang === 'fr' ? doctor.nameFr : doctor.nameEn}
                </h3>
                <p className="text-sm text-primary font-medium mb-2">
                  {lang === 'fr' ? doctor.specialty : doctor.specialtyEn}
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mb-4">
                  <MapPin className="h-3 w-3 shrink-0" />
                  {getCenterShort(doctor.center)}
                </p>
                <div className="flex gap-2">
                  <Link to={`/doctors/${doctor.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full text-xs">{t('Voir le profil', 'View Profile')}</Button>
                  </Link>
                  <Link to="/appointments" className="flex-1">
                    <Button size="sm" className="w-full text-xs bg-cta hover:bg-cta/90 text-cta-foreground">{t('Rendez-vous', 'Book')}</Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDoctors;
