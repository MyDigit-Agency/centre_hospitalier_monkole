import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { articles } from '@/data/articles';
import { ArrowRight, Newspaper } from 'lucide-react';

const NewsSection: React.FC = () => {
  const { t, lang } = useLanguage();

  return (
    <section className="section-padding" style={{ background: 'var(--section-gradient)' }}>
      <div className="container-hospital">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
              {t('Actualités & Santé', 'News & Health')}
            </h2>
            <p className="text-muted-foreground max-w-lg text-base md:text-lg">
              {t('Restez informé sur nos actualités et nos conseils santé.', 'Stay informed about our news and health advice.')}
            </p>
          </div>
          <Link to="/news">
            <Button variant="outline" className="gap-2">{t('Toutes les actualités', 'All News')} <ArrowRight className="h-4 w-4" /></Button>
          </Link>
        </div>

        {/* Featured + grid layout */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured article */}
          {articles[0] && (
            <Link to={`/news/${articles[0].id}`} className="group card-base overflow-hidden flex flex-col">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <Newspaper className="h-16 w-16 text-muted-foreground/20" />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold text-primary bg-accent px-2.5 py-1 rounded-full">
                    {lang === 'fr' ? articles[0].categoryFr : articles[0].categoryEn}
                  </span>
                  <span className="text-xs text-muted-foreground">{articles[0].date}</span>
                </div>
                <h3 className="font-heading font-bold text-foreground text-lg md:text-xl mb-3 group-hover:text-primary transition-colors leading-tight">
                  {lang === 'fr' ? articles[0].titleFr : articles[0].titleEn}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                  {lang === 'fr' ? articles[0].excerptFr : articles[0].excerptEn}
                </p>
                <span className="text-sm text-primary font-semibold flex items-center gap-1 mt-4">
                  {t('Lire l\'article', 'Read article')} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          )}

          {/* Other articles */}
          <div className="space-y-4">
            {articles.slice(1).map((article) => (
              <Link key={article.id} to={`/news/${article.id}`} className="group card-base p-5 flex gap-4 items-start">
                <div className="w-20 h-20 rounded-lg bg-muted shrink-0 flex items-center justify-center">
                  <Newspaper className="h-8 w-8 text-muted-foreground/20" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-medium text-primary">{lang === 'fr' ? article.categoryFr : article.categoryEn}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{article.date}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-foreground text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {lang === 'fr' ? article.titleFr : article.titleEn}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                    {lang === 'fr' ? article.excerptFr : article.excerptEn}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
