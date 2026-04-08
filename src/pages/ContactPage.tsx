import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, Clock, Siren, Navigation, Facebook, Twitter } from 'lucide-react';

const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const contactBlocks = [
    { titleFr: 'Standard général', titleEn: 'General Reception', phone: '0890 000 012', email: 'info@monkole.cd', descFr: 'Pour toute question générale.', descEn: 'For any general inquiries.' },
    { titleFr: 'Urgences — 24h/24', titleEn: 'Emergency — 24/7', phone: '0890 000 012', email: '', descFr: 'En cas d\'urgence médicale, appelez immédiatement.', descEn: 'In case of medical emergency, call immediately.', emergency: true },
    { titleFr: 'Rendez-vous', titleEn: 'Appointments', phone: '0890 000 012', email: 'rdv@monkole.cd', descFr: 'Pour prendre ou modifier un rendez-vous.', descEn: 'To book or change an appointment.' },
    { titleFr: 'Ressources humaines', titleEn: 'Human Resources', phone: '0890 000 012', email: 'rh@monkole.cd', descFr: 'Candidatures et informations carrières.', descEn: 'Applications and career information.' },
    { titleFr: 'Direction / Partenariats', titleEn: 'Administration / Partnerships', phone: '0890 000 012', email: 'direction@monkole.cd', descFr: 'Contact institutionnel et partenariats.', descEn: 'Institutional contact and partnerships.' },
  ];

  return (
    <Layout>
      <section className="page-hero">
        <div className="container-hospital">
          <h1>{t('Contactez-nous', 'Contact Us')}</h1>
          <p>{t('Trouvez le bon contact pour votre demande.', 'Find the right contact for your inquiry.')}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-hospital">
          {/* Emergency guidance */}
          <div className="max-w-3xl mx-auto mb-10 p-5 rounded-xl border border-emergency/30 bg-emergency/5">
            <div className="flex items-start gap-3">
              <Siren className="h-5 w-5 text-emergency shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">{t('En cas d\'urgence médicale', 'In case of medical emergency')}</p>
                <p className="text-sm text-muted-foreground">{t('Appelez immédiatement le ', 'Immediately call ')}<a href="tel:0890000012" className="font-bold text-emergency">0890 000 012</a>{t(' — ne remplissez pas le formulaire.', ' — do not use the form.')}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
            {contactBlocks.map((block) => (
              <div key={block.titleFr} className={`card-base p-6 ${block.emergency ? '!border-emergency/30 !bg-emergency/5' : ''}`}>
                <div className="flex items-center gap-2 mb-3">
                  {block.emergency && <Siren className="h-4 w-4 text-emergency" />}
                  <h3 className="font-heading font-bold text-foreground">{t(block.titleFr, block.titleEn)}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4">{t(block.descFr, block.descEn)}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground"><Phone className="h-3.5 w-3.5 text-primary" /><a href={`tel:${block.phone.replace(/\s/g, '')}`} className="hover:text-primary font-medium">{block.phone}</a></div>
                  {block.email && <div className="flex items-center gap-2 text-muted-foreground"><Mail className="h-3.5 w-3.5 text-primary" /><a href={`mailto:${block.email}`} className="hover:text-primary">{block.email}</a></div>}
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-2">{t('Envoyez-nous un message', 'Send Us a Message')}</h2>
              <p className="text-sm text-muted-foreground mb-6">{t('Pour les rendez-vous, utilisez le formulaire dédié ou appelez-nous. Ce formulaire est pour les demandes générales.', 'For appointments, use the dedicated form or call us. This form is for general inquiries.')}</p>
              {sent ? (
                <div className="p-10 rounded-xl border border-primary/20 bg-accent/50 text-center">
                  <p className="text-foreground font-semibold mb-2">{t('Message envoyé !', 'Message sent!')}</p>
                  <p className="text-sm text-muted-foreground">{t('Nous vous répondrons dans les plus brefs délais.', 'We will respond as soon as possible.')}</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">{t('Nom *', 'Name *')}</label>
                      <input required type="text" className="input-field" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">{t('Email *', 'Email *')}</label>
                      <input required type="email" className="input-field" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">{t('Sujet *', 'Subject *')}</label>
                    <input required type="text" className="input-field" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">{t('Message *', 'Message *')}</label>
                    <textarea required rows={5} className="input-field resize-none" />
                  </div>
                  <Button type="submit" size="lg" className="px-8">{t('Envoyer', 'Send')}</Button>
                </form>
              )}
            </div>
            <div>
              <h2 className="text-2xl font-heading font-bold text-foreground mb-6">{t('Nos centres', 'Our Centers')}</h2>
              
              {/* CHME */}
              <div className="card-base p-6 mb-4">
                <h3 className="font-heading font-bold text-foreground mb-1">{t('Centre Hospitalier Mère et Enfant (CHME)', 'Mother and Child Hospital Center (CHME)')}</h3>
                <span className="text-xs font-semibold text-primary">{t('Centre principal — Urgences 24h/24', 'Main Center — Emergency 24/7')}</span>
                <div className="space-y-2 text-sm text-muted-foreground mt-4">
                  <div className="flex items-start gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-primary" />10, Avenue Monkole, Mont Ngafula, Kinshasa</div>
                  <div className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-primary" /><a href="tel:0890000012" className="hover:text-primary font-medium">0890 000 012</a></div>
                  <div className="flex items-center gap-2"><Clock className="h-4 w-4 shrink-0 text-primary" />24h/24, 7j/7</div>
                </div>
                <a href="https://www.google.com/maps/place/C.h.+Monkole/data=!4m2!3m1!1s0x0:0x9b86567f41aa36c5" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex">
                  <Button variant="outline" size="sm" className="gap-1.5"><Navigation className="h-3.5 w-3.5" />{t('Itinéraire', 'Directions')}</Button>
                </a>
              </div>

              {/* Gombe */}
              <div className="card-base p-6 mb-4">
                <h3 className="font-heading font-bold text-foreground mb-1">{t('Centre Médical Monkole', 'Monkole Medical Center')}</h3>
                <span className="text-xs font-semibold text-primary">{t('Centre de consultations', 'Consultation Center')}</span>
                <div className="space-y-2 text-sm text-muted-foreground mt-4">
                  <div className="flex items-start gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-primary" />75, Avenue des Lokele, Gombe, Kinshasa</div>
                  <div className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-primary" /><a href="tel:0890003060" className="hover:text-primary font-medium">0890 003 060</a></div>
                  <div className="flex items-start gap-2"><Clock className="h-4 w-4 shrink-0 text-primary mt-0.5" /><span className="whitespace-pre-line">{t('Lun – Ven : 08h – 18h\nSam : 08h – 13h', 'Mon – Fri: 8AM – 6PM\nSat: 8AM – 1PM')}</span></div>
                </div>
                <a href="https://www.google.com/maps/place/Cente+Medical+Monkole/data=!4m2!3m1!1s0x0:0xa8b60ecf83536bfd" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex">
                  <Button variant="outline" size="sm" className="gap-1.5"><Navigation className="h-3.5 w-3.5" />{t('Itinéraire', 'Directions')}</Button>
                </a>
              </div>

              {/* Social */}
              <div className="card-base p-5">
                <h3 className="font-heading font-bold text-foreground mb-3">{t('Réseaux sociaux', 'Social Media')}</h3>
                <div className="flex gap-3">
                  <a href="https://web.facebook.com/CHMonkole" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-medium">
                    <Facebook className="h-4 w-4" /> Facebook
                  </a>
                  <a href="https://twitter.com/chmonkole" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-medium">
                    <Twitter className="h-4 w-4" /> Twitter
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;
