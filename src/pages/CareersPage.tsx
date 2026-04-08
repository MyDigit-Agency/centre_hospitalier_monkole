import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { jobs } from '@/data/jobs';
import { Heart, Users, Shield, Briefcase, Send, ArrowRight } from 'lucide-react';

const CareersPage: React.FC = () => {
  const { t, lang } = useLanguage();

  const reasons = [
    { icon: Heart, fr: 'Mission porteuse de sens', en: 'Meaningful Mission', descFr: 'Contribuez à améliorer la santé de milliers de patients chaque année.', descEn: 'Contribute to improving the health of thousands of patients each year.' },
    { icon: Users, fr: 'Équipe bienveillante', en: 'Supportive Team', descFr: 'Travaillez dans un environnement collaboratif, humain et enrichissant.', descEn: 'Work in a collaborative, caring, and enriching environment.' },
    { icon: Shield, fr: 'Excellence professionnelle', en: 'Professional Excellence', descFr: 'Développez vos compétences dans un hôpital de référence en RDC.', descEn: 'Develop your skills in a leading hospital in the DRC.' },
  ];

  return (
    <Layout>
      <section className="page-hero">
        <div className="container-hospital">
          <h1>{t('Rejoignez l\'équipe Monkole', 'Join the Monkole Team')}</h1>
          <p>{t('Faites partie d\'un hôpital engagé pour la santé et le bien-être de la communauté.', 'Be part of a hospital committed to the health and well-being of the community.')}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-hospital">
          <div className="section-header">
            <h2>{t('Pourquoi travailler chez Monkole ?', 'Why Work at Monkole?')}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {reasons.map((r) => (
              <div key={r.fr} className="text-center card-base p-7">
                <div className="mx-auto w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-5">
                  <r.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-foreground mb-2 text-lg">{t(r.fr, r.en)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t(r.descFr, r.descEn)}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-8">{t('Postes ouverts', 'Open Positions')}</h2>
          {jobs.length === 0 ? (
            <div className="p-14 rounded-xl border border-border bg-card text-center" style={{ boxShadow: 'var(--card-shadow)' }}>
              <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-heading font-bold text-foreground mb-2 text-lg">{t('Aucun poste ouvert actuellement', 'No open positions currently')}</h3>
              <p className="text-sm text-muted-foreground mb-6">{t('Envoyez-nous une candidature spontanée.', 'Send us a spontaneous application.')}</p>
              <a href="mailto:rh@monkole.cd"><Button className="gap-2 px-6"><Send className="h-4 w-4" />{t('Candidature spontanée', 'Spontaneous Application')}</Button></a>
            </div>
          ) : (
            <div className="space-y-4 mb-12">
              {jobs.map((job) => (
                <div key={job.id} className="card-base p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-heading font-bold text-foreground text-lg">{lang === 'fr' ? job.titleFr : job.titleEn}</h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1.5 text-sm text-muted-foreground">
                      <span className="font-medium">{lang === 'fr' ? job.departmentFr : job.departmentEn}</span>
                      <span>•</span>
                      <span>{lang === 'fr' ? job.typeFr : job.typeEn}</span>
                      <span>•</span>
                      <span>{job.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{lang === 'fr' ? job.descFr : job.descEn}</p>
                  </div>
                  <a href="mailto:rh@monkole.cd">
                    <Button className="gap-2 shrink-0 bg-cta hover:bg-cta/90 text-cta-foreground"><Send className="h-4 w-4" />{t('Postuler', 'Apply')}</Button>
                  </a>
                </div>
              ))}
            </div>
          )}

          <div className="p-10 rounded-2xl border border-primary/15 bg-accent/50 text-center mt-12">
            <h3 className="font-heading font-bold text-foreground mb-2 text-xl">{t('Candidature spontanée', 'Spontaneous Application')}</h3>
            <p className="text-sm text-muted-foreground mb-5 max-w-md mx-auto">{t('Aucun poste ne correspond à votre profil ? Envoyez-nous votre candidature à rh@monkole.cd', 'No position matches your profile? Send your application to rh@monkole.cd')}</p>
            <a href="mailto:rh@monkole.cd"><Button variant="outline" className="gap-2 px-6"><Send className="h-4 w-4" />{t('Envoyer ma candidature', 'Send Application')}</Button></a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CareersPage;
