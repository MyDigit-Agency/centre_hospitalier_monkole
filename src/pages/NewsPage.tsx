import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { articles } from '@/data/articles';
import { Search, Newspaper, ArrowRight } from 'lucide-react';

const NewsPage: React.FC = () => {
  const { t, lang } = useLanguage();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');

  const categories = useMemo(() => {
    const set = new Set(articles.map((a) => lang === 'fr' ? a.categoryFr : a.categoryEn));
    return ['all', ...Array.from(set)];
  }, [lang]);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const title = (lang === 'fr' ? a.titleFr : a.titleEn).toLowerCase();
      const cat = lang === 'fr' ? a.categoryFr : a.categoryEn;
      const matchQuery = !query || title.includes(query.toLowerCase());
      const matchCat = category === 'all' || cat === category;
      return matchQuery && matchCat;
    });
  }, [query, category, lang]);

  return (
    <Layout>
      <section className="page-hero">
        <div className="container-hospital">
          <h1>{t('Actualités & Santé', 'News & Health')}</h1>
          <p>{t('Restez informé sur nos actualités hospitalières et nos conseils santé.', 'Stay informed about our hospital news and health advice.')}</p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-hospital">
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="flex-1 flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-ring focus-within:border-primary transition-all">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input type="text" placeholder={t('Rechercher un article...', 'Search an article...')} value={query} onChange={(e) => setQuery(e.target.value)} className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((c) => (
                <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${category === c ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-foreground hover:bg-accent/50'}`}>
                  {c === 'all' ? t('Tous', 'All') : c}
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((article) => (
              <Link key={article.id} to={`/news/${article.id}`} className="group card-base overflow-hidden flex flex-col">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <Newspaper className="h-12 w-12 text-muted-foreground/20" />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-primary bg-accent px-2.5 py-0.5 rounded-full">{lang === 'fr' ? article.categoryFr : article.categoryEn}</span>
                    <span className="text-xs text-muted-foreground">{article.date}</span>
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2 text-sm leading-snug group-hover:text-primary transition-colors">{lang === 'fr' ? article.titleFr : article.titleEn}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed flex-1">{lang === 'fr' ? article.excerptFr : article.excerptEn}</p>
                  <span className="text-xs text-primary font-semibold flex items-center gap-1 mt-3">
                    {t('Lire', 'Read')} <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground">{t('Aucun article trouvé.', 'No article found.')}</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default NewsPage;
