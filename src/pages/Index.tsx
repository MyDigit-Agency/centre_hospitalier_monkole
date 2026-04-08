import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import QuickAccess from '@/components/home/QuickAccess';
import FindCare from '@/components/home/FindCare';
import FeaturedServices from '@/components/home/FeaturedServices';
import FeaturedDoctors from '@/components/home/FeaturedDoctors';
import CentersSection from '@/components/home/CentersSection';
import TrustSection from '@/components/home/TrustSection';
import NewsSection from '@/components/home/NewsSection';
import FAQSection from '@/components/home/FAQSection';
import FinalCTA from '@/components/home/FinalCTA';

const Index: React.FC = () => {
  return (
    <Layout>
      <HeroSection />
      <QuickAccess />
      <FindCare />
      <FeaturedServices />
      <FeaturedDoctors />
      <CentersSection />
      <TrustSection />
      <NewsSection />
      <FAQSection />
      <FinalCTA />
    </Layout>
  );
};

export default Index;
