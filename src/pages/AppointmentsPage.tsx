import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { services } from '@/data/services';
import { centers } from '@/data/centers';
import { doctors } from '@/data/doctors';
import { CalendarPlus, Phone, Siren, CheckCircle2, Clock, Shield } from 'lucide-react';

const AppointmentsPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: '', center: '', date: '', reason: '', contactMethod: 'phone', doctor: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Layout>
        <section className="section-padding">
          <div className="container-hospital text-center max-w-lg mx-auto py-12">
            <div className="p-4 rounded-full bg-success/10 text-success w-fit mx-auto mb-6"><CheckCircle2 className="h-14 w-14" /></div>
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">{t('Demande envoyée !', 'Request Sent!')}</h1>
            <p className="text-muted-foreground mb-8 leading-relaxed">{t('Votre demande de rendez-vous a été enregistrée. Notre équipe vous contactera dans les plus brefs délais pour confirmer votre rendez-vous.', 'Your appointment request has been registered. Our team will contact you shortly to confirm your appointment.')}</p>
            <Button onClick={() => setSubmitted(false)} size="lg">{t('Nouveau rendez-vous', 'New Appointment')}</Button>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="page-hero">
        <div className="container-hospital">
          <h1>{t('Prendre rendez-vous', 'Book an Appointment')}</h1>
          <p>{t('Remplissez le formulaire ci-dessous et notre équipe vous recontactera pour confirmer votre rendez-vous.', 'Fill out the form below and our team will contact you to confirm your appointment.')}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-hospital">
          <div className="max-w-3xl mx-auto">
            {/* Emergency notice */}
            <div className="mb-6 p-5 rounded-xl border border-emergency/30 bg-emergency/5 flex items-start gap-3">
              <Siren className="h-5 w-5 text-emergency shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground mb-1">{t('En cas d\'urgence médicale', 'In case of medical emergency')}</p>
                <p className="text-sm text-muted-foreground">{t('Appelez immédiatement le ', 'Immediately call ')}<a href="tel:0890000012" className="font-bold text-emergency">0890 000 012</a>{t(' ou rendez-vous directement aux urgences du CHME.', ' or go directly to the CHME emergency department.')}</p>
              </div>
            </div>

            {/* Reassurance */}
            <div className="mb-8 p-5 rounded-xl border border-primary/15 bg-accent/50 flex items-start gap-3">
              <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-foreground font-medium">{t('Votre demande sera traitée rapidement', 'Your request will be processed promptly')}</p>
                <p className="text-sm text-muted-foreground mt-0.5">{t('Notre équipe vous contactera pour confirmer votre rendez-vous et répondre à vos questions.', 'Our team will contact you to confirm your appointment and answer your questions.')}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-5 mb-8">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">{t('Nom complet *', 'Full Name *')}</label>
                  <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">{t('Téléphone *', 'Phone *')}</label>
                  <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">{t('Email', 'Email')}</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">{t('Centre *', 'Center *')}</label>
                  <select required value={form.center} onChange={(e) => setForm({ ...form, center: e.target.value })} className="input-field">
                    <option value="">{t('Sélectionner un centre...', 'Select a center...')}</option>
                    {centers.map((c) => <option key={c.id} value={c.id}>{lang === 'fr' ? c.nameFr : c.nameEn}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">{t('Service / Spécialité *', 'Service / Specialty *')}</label>
                  <select required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="input-field">
                    <option value="">{t('Sélectionner...', 'Select...')}</option>
                    {services.map((s) => <option key={s.id} value={s.id}>{lang === 'fr' ? s.nameFr : s.nameEn}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">{t('Date souhaitée', 'Preferred Date')}</label>
                  <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">{t('Médecin préféré (optionnel)', 'Preferred Doctor (optional)')}</label>
                  <select value={form.doctor} onChange={(e) => setForm({ ...form, doctor: e.target.value })} className="input-field">
                    <option value="">{t('Pas de préférence', 'No preference')}</option>
                    {doctors.map((d) => <option key={d.id} value={d.id}>{lang === 'fr' ? d.nameFr : d.nameEn}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">{t('Mode de contact préféré', 'Preferred Contact Method')}</label>
                  <select value={form.contactMethod} onChange={(e) => setForm({ ...form, contactMethod: e.target.value })} className="input-field">
                    <option value="phone">{t('Téléphone', 'Phone')}</option>
                    <option value="email">{t('Email', 'Email')}</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-foreground mb-2">{t('Motif de la consultation', 'Reason for Visit')}</label>
                  <textarea rows={3} value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="input-field resize-none" />
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button type="submit" size="lg" className="gap-2 bg-cta hover:bg-cta/90 text-cta-foreground px-8">
                  <CalendarPlus className="h-5 w-5" />
                  {t('Envoyer la demande', 'Send Request')}
                </Button>
                <a href="tel:0890000012">
                  <Button type="button" size="lg" variant="outline" className="gap-2 px-8">
                    <Phone className="h-5 w-5" />
                    {t('Appeler directement', 'Call Directly')}
                  </Button>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AppointmentsPage;
