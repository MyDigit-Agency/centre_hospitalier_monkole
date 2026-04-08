import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Phone, Search, Menu, X, Globe, ChevronDown, Siren } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logoMonkole from '@/assets/logo-monkole.png';

const navItems = [
  { pathFr: 'Accueil', pathEn: 'Home', href: '/' },
  { pathFr: 'Services', pathEn: 'Services', href: '/services' },
  { pathFr: 'Médecins', pathEn: 'Doctors', href: '/doctors' },
  { pathFr: 'Centres', pathEn: 'Centers', href: '/centers' },
  { pathFr: 'Rendez-vous', pathEn: 'Appointments', href: '/appointments' },
  { pathFr: 'Urgences', pathEn: 'Emergency', href: '/emergency' },
  { pathFr: 'Actualités', pathEn: 'News', href: '/news' },
  { pathFr: 'À propos', pathEn: 'About', href: '/about' },
  { pathFr: 'Carrières', pathEn: 'Careers', href: '/careers' },
  { pathFr: 'Contact', pathEn: 'Contact', href: '/contact' },
];

interface HeaderProps {
  onSearchOpen: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSearchOpen }) => {
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border/60 shadow-sm">
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="container-hospital flex items-center justify-between py-1.5 text-sm">
          <a href="tel:0890000012" className="flex items-center gap-1.5 hover:opacity-80 transition-opacity font-medium">
            <Phone className="h-3.5 w-3.5" />
            <span>0890 000 012</span>
          </a>
          <div className="flex items-center gap-5">
            <Link to="/emergency" className="hidden sm:flex items-center gap-1.5 font-medium hover:opacity-80 transition-opacity">
              <Siren className="h-3.5 w-3.5" />
              {t('Urgences 24h/24', 'Emergency 24/7')}
            </Link>
            <button
              onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
              className="flex items-center gap-1.5 font-semibold hover:opacity-80 transition-opacity"
            >
              <Globe className="h-3.5 w-3.5" />
              {lang === 'fr' ? 'EN' : 'FR'}
            </button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-hospital">
        <div className="flex items-center justify-between h-[4.5rem]">
          {/* Logo only */}
          <Link to="/" className="shrink-0">
            <img src={logoMonkole} alt="Centre Hospitalier Monkole" className="h-11 md:h-[3.25rem] w-auto" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5 ml-8">
            {navItems.slice(1, 8).map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`relative px-3.5 py-2 text-[0.8125rem] font-medium tracking-wide rounded-md transition-all duration-200 ${
                    isActive
                      ? 'text-primary'
                      : 'text-foreground/65 hover:text-primary'
                  }`}
                >
                  {t(item.pathFr, item.pathEn)}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
            <div className="relative group">
              <button className="px-3.5 py-2 text-[0.8125rem] font-medium tracking-wide rounded-md transition-all duration-200 text-foreground/65 hover:text-primary flex items-center gap-1">
                {t('Plus', 'More')} <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <div className="absolute right-0 top-full pt-2 hidden group-hover:block">
                <div className="bg-card border border-border rounded-lg shadow-lg py-1.5 min-w-[170px]">
                  {navItems.slice(8).map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="block px-4 py-2.5 text-[0.8125rem] font-medium text-foreground/65 hover:text-primary hover:bg-accent/40 transition-colors"
                    >
                      {t(item.pathFr, item.pathEn)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3 ml-auto pl-4">
            <button
              onClick={onSearchOpen}
              className="p-2 rounded-full text-foreground/50 hover:text-primary hover:bg-accent/40 transition-all duration-200"
              aria-label={t('Rechercher', 'Search')}
            >
              <Search className="h-[1.125rem] w-[1.125rem]" />
            </button>
            <Link to="/appointments">
              <Button size="sm" className="hidden sm:inline-flex bg-cta hover:bg-cta/85 text-cta-foreground font-semibold text-[0.8125rem] px-5 h-9 rounded-lg shadow-sm transition-all duration-200 hover:shadow-md">
                {t('Prendre rendez-vous', 'Book Appointment')}
              </Button>
            </Link>
            <button
              className="lg:hidden p-2 rounded-md text-foreground/70 hover:text-primary hover:bg-accent/40 transition-all duration-200"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border/60 bg-card">
          <nav className="container-hospital py-3 space-y-0.5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === item.href
                    ? 'text-primary bg-accent/60'
                    : 'text-foreground/65 hover:text-primary hover:bg-accent/30'
                }`}
              >
                {t(item.pathFr, item.pathEn)}
              </Link>
            ))}
            <div className="pt-3 px-4">
              <Link to="/appointments" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-cta hover:bg-cta/85 text-cta-foreground font-semibold rounded-lg shadow-sm">
                  {t('Prendre rendez-vous', 'Book Appointment')}
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
