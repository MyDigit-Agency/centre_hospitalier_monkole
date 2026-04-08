import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Shield, Heart, Users, Award, ArrowRight } from 'lucide-react';

const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  const values = [
    { icon: Heart, fr: 'Compassion', en: 'Compassion', descFr: 'Chaque patient est accueilli avec dignité, respect et empathie.', descEn: 'Every patient is welcomed with dignity, respect, and empathy.' },
    { icon: Shield, fr: 'Excellence', en: 'Excellence', descFr: 'Nous nous engageons à offrir les meilleurs soins possibles.', descEn: 'We are committed to providing the best possible care.' },
    { icon: Users, fr: 'Service', en: 'Service', descFr: 'Au service de la communauté avec dévouement et professionnalisme.', descEn: 'Serving the community with dedication and professionalism.' },
    { icon: Award, fr: 'Intégrité', en: 'Integrity', descFr: 'Transparence et éthique dans toutes nos pratiques médicales.', descEn: 'Transparency and ethics in all our medical practices.' },
  ];

  const timeline = [
    { year: '1991', fr: 'Fondation du Centre Hospitalier Monkole par CECFOR', en: 'Foundation of Centre Hospitalier Monkole by CECFOR' },
    { year: '2000', fr: 'Extension des services de spécialité et développement du plateau technique', en: 'Expansion of specialty services and technical platform development' },
    { year: '2010', fr: 'Ouverture du Centre Médical Monkole à la Gombe', en: 'Opening of Monkole Medical Center in Gombe' },
    { year: '2020', fr: 'Modernisation continue du plateau technique et des infrastructures', en: 'Ongoing modernization of technical facilities and infrastructure' },
  ];

  return (
    <Layout>
      <section className="page-hero">
        <div className="container-hospital">
          <h1>{t('À propos de Monkole', 'About Monkole')}</h1>
          <p>{t('Un engagement constant pour l\'excellence médicale et le soin centré sur le patient.', 'A constant commitment to medical excellence and patient-centered care.')}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-hospital">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
            <div>
              <span className="text-sm font-bold text-primary uppercase tracking-wider mb-3 block">{t('Notre mission', 'Our Mission')}</span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-5">{t('Soigner avec excellence et humanité', 'Caring with excellence and humanity')}</h2>
              <p className="text-muted-foreground leading-relaxed text-base">{t('Offrir des soins médicaux de qualité accessibles à tous, dans le respect de la dignité de chaque personne, en formant des professionnels de santé et en contribuant au développement sanitaire de la communauté.', 'To provide quality medical care accessible to all, respecting the dignity of every person, training healthcare professionals, and contributing to the health development of the community.')}</p>
            </div>
            <div>
              <span className="text-sm font-bold text-primary uppercase tracking-wider mb-3 block">{t('Notre vision', 'Our Vision')}</span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-5">{t('Un hôpital de référence en Afrique', 'A leading hospital in Africa')}</h2>
              <p className="text-muted-foreground leading-relaxed text-base">{t('Être un centre hospitalier de référence en Afrique centrale, reconnu pour la qualité de ses soins, la compétence de ses équipes et son impact positif sur la santé de la communauté.', 'To be a leading hospital center in Central Africa, recognized for the quality of its care, the competence of its teams, and its positive impact on community health.')}</p>
            </div>
          </div>

          <div className="mb-20">
            <div className="section-header">
              <h2>{t('Nos valeurs', 'Our Values')}</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {values.map((v) => (
                <div key={v.fr} className="text-center card-base p-7">
                  <div className="mx-auto w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-5">
                    <v.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2 text-lg">{t(v.fr, v.en)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{t(v.descFr, v.descEn)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <div className="section-header">
              <h2>{t('Notre histoire', 'Our History')}</h2>
            </div>
            <div className="max-w-2xl mx-auto">
              <div className="space-y-0">
                {timeline.map((item, i) => (
                  <div key={item.year} className="flex gap-6">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-sm">
                        <span className="text-xs font-bold text-primary-foreground">{item.year}</span>
                      </div>
                      {i < timeline.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
                    </div>
                    <div className="pb-10">
                      <span className="text-sm font-bold text-primary">{item.year}</span>
                      <p className="text-foreground mt-1 leading-relaxed">{t(item.fr, item.en)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-center p-10 md:p-14 rounded-2xl bg-accent/50 border border-primary/10">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">{t('Découvrez nos services', 'Discover Our Services')}</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">{t('Explorez notre offre complète de soins médicaux.', 'Explore our full range of medical services.')}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/services"><Button size="lg" className="gap-2 px-8">{t('Nos services', 'Our Services')} <ArrowRight className="h-4 w-4" /></Button></Link>
              <Link to="/contact"><Button size="lg" variant="outline" className="px-8">{t('Nous contacter', 'Contact Us')}</Button></Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
