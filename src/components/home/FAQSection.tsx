import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const FAQSection: React.FC = () => {
  const { t } = useLanguage();

  const faqs = [
    {
      qFr: 'Comment prendre rendez-vous ?',
      qEn: 'How do I book an appointment?',
      aFr: 'Vous pouvez prendre rendez-vous en ligne via notre page Rendez-vous, par téléphone au 0890 000 012, ou directement à l\'accueil de l\'un de nos centres.',
      aEn: 'You can book an appointment online via our Appointments page, by phone at 0890 000 012, or directly at the reception of one of our centers.',
    },
    {
      qFr: 'Quel centre choisir pour ma consultation ?',
      qEn: 'Which center should I choose for my consultation?',
      aFr: 'Le Centre Hospitalier Mère et Enfant (CHME) à Mont Ngafula offre l\'ensemble des services, y compris les urgences 24h/24. Le Centre Médical Monkole à la Gombe propose des consultations spécialisées en semaine.',
      aEn: 'The Mother and Child Hospital Center (CHME) in Mont Ngafula offers all services, including 24/7 emergency care. Monkole Medical Center in Gombe offers specialized consultations on weekdays.',
    },
    {
      qFr: 'Que faire en cas d\'urgence ?',
      qEn: 'What should I do in case of emergency?',
      aFr: 'En cas d\'urgence, appelez immédiatement le 0890 000 012 ou rendez-vous directement au service des urgences du CHME à Mont Ngafula, ouvert 24h/24, 7j/7.',
      aEn: 'In case of emergency, immediately call 0890 000 012 or go directly to the CHME emergency department in Mont Ngafula, open 24/7.',
    },
    {
      qFr: 'Comment préparer ma consultation ?',
      qEn: 'How do I prepare for a consultation?',
      aFr: 'Apportez votre pièce d\'identité, votre carnet de santé si vous en avez un, vos résultats d\'examens précédents et la liste de vos médicaments actuels.',
      aEn: 'Bring your ID, your health booklet if you have one, previous test results, and a list of your current medications.',
    },
    {
      qFr: 'Quels modes de paiement sont acceptés ?',
      qEn: 'What payment methods are accepted?',
      aFr: 'Nous acceptons les paiements en espèces, par mobile money et par virement bancaire. Certaines assurances santé sont également acceptées.',
      aEn: 'We accept cash payments, mobile money, and bank transfers. Certain health insurance plans are also accepted.',
    },
  ];

  return (
    <section className="section-padding bg-card">
      <div className="container-hospital">
        <div className="section-header">
          <h2>{t('Questions fréquentes', 'Frequently Asked Questions')}</h2>
          <p>{t('Retrouvez les réponses aux questions les plus fréquentes de nos patients.', 'Find answers to our patients\' most common questions.')}</p>
        </div>
        <div className="max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-background border border-border rounded-xl px-6 overflow-hidden data-[state=open]:border-primary/20 transition-colors">
                <AccordionTrigger className="text-left font-heading font-semibold text-foreground py-5 hover:no-underline text-[15px]">
                  {t(faq.qFr, faq.qEn)}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground pb-5 leading-relaxed">
                  {t(faq.aFr, faq.aEn)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
