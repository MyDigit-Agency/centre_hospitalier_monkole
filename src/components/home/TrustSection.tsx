import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, Users, HeartHandshake, Award } from 'lucide-react';

const TrustSection: React.FC = () => {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: Shield,
      fr: 'Excellence médicale',
      en: 'Medical Excellence',
      descFr: 'Des standards de soins élevés avec un plateau technique moderne et des protocoles médicaux rigoureux.',
      descEn: 'High care standards with modern technical facilities and rigorous medical protocols.',
    },
    {
      icon: Users,
      fr: 'Équipe qualifiée',
      en: 'Qualified Team',
      descFr: 'Des professionnels de santé formés, expérimentés et dévoués au service de votre bien-être.',
      descEn: 'Trained, experienced, and dedicated healthcare professionals serving your well-being.',
    },
    {
      icon: HeartHandshake,
      fr: 'Soins centrés sur le patient',
      en: 'Patient-Centered Care',
      descFr: 'Une approche humaine et bienveillante qui place le patient et sa famille au cœur de chaque décision.',
      descEn: 'A compassionate, human approach that puts the patient and family at the heart of every decision.',
    },
    {
      icon: Award,
      fr: 'Hôpital de référence',
      en: 'Leading Hospital',
      descFr: 'Reconnu comme centre hospitalier de référence en République Démocratique du Congo depuis plus de 30 ans.',
      descEn: 'Recognized as a leading hospital center in the Democratic Republic of Congo for over 30 years.',
    },
  ];

  const stats = [
    { value: '30+', fr: 'Années d\'engagement', en: 'Years of Service' },
    { value: '2', fr: 'Centres à Kinshasa', en: 'Centers in Kinshasa' },
    { value: '10+', fr: 'Spécialités médicales', en: 'Medical Specialties' },
    { value: '24/7', fr: 'Urgences disponibles', en: 'Emergency Available' },
  ];

  return (
    <section className="section-padding overflow-hidden" style={{ background: 'var(--hero-gradient)' }}>
      <div className="container-hospital">
        <div className="section-header">
          <h2 className="!text-primary-foreground">{t('Pourquoi choisir Monkole ?', 'Why Choose Monkole?')}</h2>
          <p className="!text-primary-foreground/70">{t('Un engagement constant pour la qualité des soins et le bien-être de nos patients.', 'A constant commitment to quality care and patient well-being.')}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16">
          {pillars.map((p) => (
            <div key={p.fr} className="text-center p-6 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/10 backdrop-blur-sm">
              <div className="mx-auto w-14 h-14 rounded-xl bg-primary-foreground/10 flex items-center justify-center mb-5">
                <p.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="font-heading font-bold text-primary-foreground mb-2 text-lg">{t(p.fr, p.en)}</h3>
              <p className="text-sm text-primary-foreground/65 leading-relaxed">{t(p.descFr, p.descEn)}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((s) => (
            <div key={s.fr} className="text-center">
              <div className="text-4xl md:text-5xl font-heading font-extrabold text-primary-foreground mb-2 tracking-tight">{s.value}</div>
              <div className="text-sm text-primary-foreground/60 font-medium">{t(s.fr, s.en)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
