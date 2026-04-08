import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { articles } from '@/data/articles';
import { ChevronRight, ArrowRight, CalendarDays } from 'lucide-react';

const ArticleDetail: React.FC = () => {
  const { id } = useParams();
  const { t, lang } = useLanguage();
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return <Layout><div className="container-hospital section-padding text-center"><h1 className="text-2xl font-heading font-bold">{t('Article non trouvé', 'Article not found')}</h1><Link to="/news" className="text-primary mt-4 inline-block">{t('Retour aux actualités', 'Back to news')}</Link></div></Layout>;
  }

  const related = articles.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <Layout>
      <section className="bg-primary text-primary-foreground py-12 md:py-16">
        <div className="container-hospital max-w-3xl">
          <nav className="flex items-center gap-2 text-sm text-primary-foreground/50 mb-5">
            <Link to="/" className="hover:text-primary-foreground">{t('Accueil', 'Home')}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/news" className="hover:text-primary-foreground">{t('Actualités', 'News')}</Link>
            <ChevronRight className="h-3.5 w-3.5" />
          </nav>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold bg-primary-foreground/20 px-3 py-1 rounded-full">{lang === 'fr' ? article.categoryFr : article.categoryEn}</span>
            <span className="text-sm text-primary-foreground/50 flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" />{article.date}</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-heading font-extrabold leading-tight">{lang === 'fr' ? article.titleFr : article.titleEn}</h1>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-hospital max-w-3xl mx-auto">
          <div className="prose prose-neutral max-w-none">
            <p className="text-lg text-foreground leading-relaxed mb-6 font-medium">{lang === 'fr' ? article.excerptFr : article.excerptEn}</p>
            <p className="text-muted-foreground leading-relaxed text-base">{lang === 'fr' ? article.bodyFr : article.bodyEn}</p>
          </div>

          {related.length > 0 && (
            <div className="mt-16 pt-10 border-t border-border">
              <h2 className="text-xl font-heading font-bold text-foreground mb-6">{t('Articles associés', 'Related Articles')}</h2>
              <div className="grid sm:grid-cols-3 gap-4">
                {related.map((a) => (
                  <Link key={a.id} to={`/news/${a.id}`} className="card-base p-5 group block">
                    <span className="text-xs text-primary font-semibold">{lang === 'fr' ? a.categoryFr : a.categoryEn}</span>
                    <h4 className="font-heading font-semibold text-foreground text-sm mt-1.5 leading-snug group-hover:text-primary transition-colors">{lang === 'fr' ? a.titleFr : a.titleEn}</h4>
                    <span className="text-xs text-primary font-medium flex items-center gap-1 mt-2">
                      {t('Lire', 'Read')} <ArrowRight className="h-3 w-3" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default ArticleDetail;
