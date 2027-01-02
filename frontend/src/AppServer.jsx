import { Navigate, Route, Routes } from 'react-router-dom';
import { Suspense } from 'react';
import Layout from '@/components/layout/Layout.jsx';
import { PageLoader } from '@/components/ui/index.jsx';
import AnalyticsConsent from '@/components/analytics/AnalyticsConsent.jsx';
import CookieBanner from '@/components/layout/CookieBanner.jsx';
import ClientOnly from '@/components/utils/ClientOnly.jsx';

import HomePage from '@/pages/HomePage.jsx';
import AboutPage from '@/pages/AboutPage.jsx';
import ServicesPage from '@/pages/ServicesPage.jsx';
import ServiceDetailsPage from '@/pages/ServiceDetailsPage.jsx';
import SeoPricingPage from '@/pages/SeoPricingPage.jsx';
import GoogleAdsPricingPage from '@/pages/GoogleAdsPricingPage.jsx';
import WebsiteDesignSeoPage from '@/pages/WebsiteDesignSeoPage.jsx';
import SocialGrowthPage from '@/pages/SocialGrowthPage.jsx';
import LocalSeoServicesPage from '@/pages/LocalSeoServicesPage.jsx';
import ContractorCalculatorPage from '@/pages/ContractorCalculatorPage.jsx';
import MiamiDigitalMarketingPage from '@/pages/MiamiDigitalMarketingPage.jsx';
import DiagnosticPage from '@/pages/DiagnosticPage.jsx';
import PascoPage from '@/pages/PascoPage.jsx';
import ControlPage from '@/pages/ControlPage.jsx';
import CustomerServicePage from '@/pages/CustomerServicePage.jsx';
import ProjectsPage from '@/pages/ProjectsPage.jsx';
import PortfolioPage from '@/pages/PortfolioPage.jsx';
import AureliaPage from '@/pages/AureliaPage.jsx';
import PortfolioDetailsPage from '@/pages/PortfolioDetailsPage.jsx';
import CaseStudiesPage from '@/pages/CaseStudiesPage.jsx';
import CaseStudyDetailsPage from '@/pages/CaseStudyDetailsPage.jsx';
import IndustriesPage from '@/pages/IndustriesPage.jsx';
import IndustryDetailsPage from '@/pages/IndustryDetailsPage.jsx';
import PartnersPage from '@/pages/PartnersPage.jsx';
import BlogPage from '@/pages/blog/BlogPage.jsx';
import BlogDetailsPage from '@/pages/blog/BlogDetailsPage.jsx';
import TestimonialsPage from '@/pages/TestimonialsPage.jsx';
import FaqPage from '@/pages/FaqPage.jsx';
import CareersPage from '@/pages/CareersPage.jsx';
import CareerDetailsPage from '@/pages/CareerDetailsPage.jsx';
import ContactPage from '@/pages/ContactPage.jsx';
import ConsultationPage from '@/pages/ConsultationPage.jsx';
import VerifyPage from '@/pages/VerifyPage.jsx';
import LegalPage from '@/pages/legal/LegalPage.jsx';
import NotFoundPage from '@/pages/NotFoundPage.jsx';

/** Eager server-only route tree so static HTML never contains a lazy-route fallback. */
export default function AppServer() {
  return (
    <>
      <Suspense fallback={<PageLoader label="Page" />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/search-engine-optimization-seo" element={<SeoPricingPage />} />
          <Route path="services/google-ads-analytics-management" element={<GoogleAdsPricingPage />} />
          <Route path="services/pay-per-click-ppc-advertising" element={<Navigate to="/services/google-ads-analytics-management" replace />} />
          <Route path="services/professional-website-development-services" element={<WebsiteDesignSeoPage />} />
          <Route path="services/social-media-marketing-advertising" element={<SocialGrowthPage />} />
          <Route path="services/:slug" element={<ServiceDetailsPage />} />
          <Route path="local-seo-services-for-small-business" element={<LocalSeoServicesPage />} />
          <Route path="contractor-lead-cost-calculator" element={<ContractorCalculatorPage />} />
          <Route path="pricing" element={<Navigate to="/services" replace />} />
          <Route path="growth-solutions" element={<Navigate to="/services/professional-website-development-services" replace />} />
          <Route path="miami-digital-marketing" element={<MiamiDigitalMarketingPage />} />
          <Route path="diagnostic" element={<DiagnosticPage />} />
          <Route path="pasco" element={<PascoPage />} />
          <Route path="control" element={<ControlPage />} />
          <Route path="customer-service" element={<CustomerServicePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="seo" element={<Navigate to="/services/search-engine-optimization-seo" replace />} />
          <Route path="google-ads" element={<Navigate to="/services/google-ads-analytics-management" replace />} />
          <Route path="social-growth" element={<Navigate to="/services/social-media-marketing-advertising" replace />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="portfolio/aurelia" element={<AureliaPage />} />
          <Route path="portfolio/:slug" element={<PortfolioDetailsPage />} />
          <Route path="case-studies" element={<CaseStudiesPage />} />
          <Route path="case-studies/:slug" element={<CaseStudyDetailsPage />} />
          <Route path="industries" element={<IndustriesPage />} />
          <Route path="industries/:slug" element={<IndustryDetailsPage />} />
          <Route path="partners" element={<PartnersPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogDetailsPage />} />
          <Route path="testimonials" element={<TestimonialsPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="careers" element={<CareersPage />} />
          <Route path="careers/:slug" element={<CareerDetailsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="consultation" element={<ConsultationPage />} />
          <Route path="verify" element={<VerifyPage />} />
          <Route path="verify/:token" element={<VerifyPage />} />
          <Route path="privacy" element={<LegalPage />} />
          <Route path="terms" element={<LegalPage />} />
          <Route path="cookies" element={<LegalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      </Suspense>
      <AnalyticsConsent />
      <ClientOnly><CookieBanner /></ClientOnly>
    </>
  );
}
