import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter } from 'lucide-react';
import logoMonkole from '@/assets/logo-monkole.png';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-hospital section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <img src={logoMonkole} alt="Centre Hospitalier Monkole" className="h-10 w-auto brightness-0 invert" />
              <div>
                <span className="font-heading font-bold text-lg block leading-tight">Monkole</span>
                <span className="text-xs opacity-60">CECFOR - asbl</span>
              </div>
            </div>
            <p className="text-sm opacity-70 leading-relaxed mb-4">
              {t(
                'Centre hospitalier de référence en République Démocratique du Congo, engagé pour l\'excellence médicale et le soin centré sur le patient.',
                'A leading hospital center in the Democratic Republic of Congo, committed to medical excellence and patient-centered care.'
              )}
            </p>
            <div className="flex items-center gap-3">
              <a href="https://web.facebook.com/CHMonkole" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://twitter.com/chmonkole" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">{t('Liens rapides', 'Quick Links')}</h4>
            <ul className="space-y-2 text-sm opacity-70">
              {[
                { to: '/services', fr: 'Nos services', en: 'Our Services' },
                { to: '/doctors', fr: 'Nos médecins', en: 'Our Doctors' },
                { to: '/centers', fr: 'Nos centres', en: 'Our Centers' },
                { to: '/appointments', fr: 'Prendre rendez-vous', en: 'Book Appointment' },
                { to: '/emergency', fr: 'Urgences', en: 'Emergency' },
                { to: '/about', fr: 'À propos', en: 'About Us' },
                { to: '/careers', fr: 'Carrières', en: 'Careers' },
                { to: '/news', fr: 'Actualités', en: 'News' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:opacity-100 transition-opacity">
                    {t(link.fr, link.en)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Centers */}
          <div>
            <h4 className="font-heading font-semibold mb-4">{t('Nos centres', 'Our Centers')}</h4>
            <div className="space-y-5">
              <div>
                <p className="text-sm font-medium mb-1">{t('Centre Hospitalier Mère et Enfant', 'Mother & Child Hospital Center')}</p>
                <ul className="space-y-1.5 text-sm opacity-70">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                    <span>10, Av. Monkole, Mont Ngafula</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <a href="tel:0890000012" className="hover:opacity-100">0890 000 012</a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>24h/24, 7j/7</span>
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium mb-1">{t('Centre Médical Monkole', 'Monkole Medical Center')}</p>
                <ul className="space-y-1.5 text-sm opacity-70">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                    <span>75, Av. des Lokele, Gombe</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <a href="tel:0890003060" className="hover:opacity-100">0890 003 060</a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0" />
                    <span>{t('Lun – Ven : 08h – 18h', 'Mon – Fri: 8AM – 6PM')}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Emergency */}
          <div>
            <h4 className="font-heading font-semibold mb-4">{t('Urgences', 'Emergency')}</h4>
            <div className="bg-emergency/20 rounded-lg p-4 mb-4">
              <p className="text-sm font-semibold mb-2">{t('Numéro d\'urgence', 'Emergency Number')}</p>
              <a href="tel:0890000012" className="text-xl font-bold font-heading">
                0890 000 012
              </a>
              <p className="text-xs opacity-70 mt-1">{t('Disponible 24h/24', 'Available 24/7')}</p>
            </div>
            <Link to="/emergency" className="text-sm font-medium opacity-70 hover:opacity-100 transition-opacity underline underline-offset-2">
              {t('Page Urgences →', 'Emergency Page →')}
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs opacity-50">
          <p>© {new Date().getFullYear()} Centre Hospitalier Monkole — CECFOR asbl. {t('Tous droits réservés.', 'All rights reserved.')}</p>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="hover:opacity-100">{t('Mentions légales', 'Legal Notice')}</Link>
            <Link to="/contact" className="hover:opacity-100">{t('Politique de confidentialité', 'Privacy Policy')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
