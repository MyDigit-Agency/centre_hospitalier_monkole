import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-hospital text-center py-16">
          <h1 className="text-7xl md:text-9xl font-heading font-extrabold text-primary/20 mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3">
            {t('Page introuvable', 'Page Not Found')}
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            {t(
              'La page que vous recherchez n\'existe pas ou a été déplacée.',
              'The page you are looking for does not exist or has been moved.'
            )}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/">
              <Button size="lg" className="gap-2">
                <Home className="h-4 w-4" />
                {t('Retour à l\'accueil', 'Back to Home')}
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline">
                {t('Nous contacter', 'Contact Us')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
