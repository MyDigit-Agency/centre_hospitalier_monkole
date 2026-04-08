import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { doctors } from '@/data/doctors';
import { centers } from '@/data/centers';
import { Search, MapPin, UserCircle } from 'lucide-react';

const DoctorsPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('all');
  const [centerFilter, setCenterFilter] = useState('all');

  const specialties = useMemo(() => {
    const set = new Set(doctors.map((d) => lang === 'fr' ? d.specialty : d.specialtyEn));
    return ['all', ...Array.from(set)];
  }, [lang]);

  const getCenterShort = (centerId: string) => {
    if (centerId === 'chme-mont-ngafula') return 'CHME — Mont Ngafula';
    return lang === 'fr' ? 'Centre Médical — Gombe' : 'Medical Center — Gombe';
  };

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const name = (lang === 'fr' ? d.nameFr : d.nameEn).toLowerCase();
      const spec = lang === 'fr' ? d.specialty : d.specialtyEn;
      const matchQuery = !query || name.includes(query.toLowerCase()) || spec.toLowerCase().includes(query.toLowerCase());
      const matchSpec = specialty === 'all' || spec === specialty;
      const matchCenter = centerFilter === 'all' || d.center === centerFilter;
      return matchQuery && matchSpec && matchCenter;
    });
  }, [query, specialty, centerFilter, lang]);

  return (
    <Layout>
      <section className="page-hero">
        <div className="container-hospital">
          <h1>{t('Nos médecins', 'Our Doctors')}</h1>
          <p>{t('Trouvez le spécialiste adapté à vos besoins de santé.', 'Find the right specialist for your health needs.')}</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-hospital">
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="flex-1 flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-ring focus-within:border-primary transition-all">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input type="text" placeholder={t('Rechercher un médecin...', 'Search a doctor...')} value={query} onChange={(e) => setQuery(e.target.value)} className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
            </div>
            <select value={specialty} onChange={(e) => setSpecialty(e.target.value)} className="input-field max-w-xs">
              {specialties.map((s) => (
                <option key={s} value={s}>{s === 'all' ? t('Toutes les spécialités', 'All specialties') : s}</option>
              ))}
            </select>
            <select value={centerFilter} onChange={(e) => setCenterFilter(e.target.value)} className="input-field max-w-xs">
              <option value="all">{t('Tous les centres', 'All centers')}</option>
              {centers.map((c) => (
                <option key={c.id} value={c.id}>{lang === 'fr' ? c.nameFr : c.nameEn}</option>
              ))}
            </select>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((doctor) => (
              <div key={doctor.id} className="group card-base overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-muted flex items-center justify-center">
                  <UserCircle className="h-20 w-20 text-muted-foreground/30" />
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-foreground mb-1 group-hover:text-primary transition-colors">{lang === 'fr' ? doctor.nameFr : doctor.nameEn}</h3>
                  <p className="text-sm text-primary font-semibold mb-1">{lang === 'fr' ? doctor.specialty : doctor.specialtyEn}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mb-2"><MapPin className="h-3 w-3" />{getCenterShort(doctor.center)}</p>
                  <p className="text-xs text-muted-foreground mb-4 leading-relaxed line-clamp-2">{lang === 'fr' ? doctor.bioFr : doctor.bioEn}</p>
                  <div className="flex gap-2">
                    <Link to={`/doctors/${doctor.id}`} className="flex-1"><Button variant="outline" size="sm" className="w-full text-xs">{t('Voir le profil', 'View Profile')}</Button></Link>
                    <Link to="/appointments" className="flex-1"><Button size="sm" className="w-full text-xs bg-cta hover:bg-cta/90 text-cta-foreground">{t('Rendez-vous', 'Book')}</Button></Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">{t('Aucun médecin trouvé.', 'No doctor found.')}</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default DoctorsPage;
