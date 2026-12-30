// Used for offline builds and during a rolling upgrade from the original seven-industry API.
export const interiorDesign = {
  _id: 'static-interior-design',
  name: 'Interior Design',
  slug: 'interior-design',
  shortDescription: 'We build portfolio websites and create 3D room models for interior designers. Reach local clients through SEO and online marketing or show a client how a proposed space could look before they commit.',
  description: '<h2>From concept to published project</h2><p>Imagine a homeowner choosing between a larger kitchen island and more room around the dining table. Two views from the same angle can help the family compare the options.</p><p>After installation, pair approved photos with the original concept on your website. Explain which layout the family chose and why. A visitor planning a similar remodel can see how you make decisions and request a consultation.</p>',
  challenges: [
    { title: 'Galleries without context', description: 'A finished room rarely tells visitors who designed the layout or selected the furniture.' },
    { title: 'Floor plans feel abstract', description: 'A client can read the dimensions of a sectional and still struggle to picture how much of the room it will occupy.' },
  ],
  solutions: [
    { title: 'Searchable projects', description: 'Group rooms by project, explain the brief and link each gallery to the right service.' },
    { title: 'Consultation requests', description: 'Ask about location, budget and timing so the first call can focus on design priorities.' },
    { title: 'Room models for client reviews', description: 'Place the proposed furniture in a model of the room and compare options from the doorway or a seated viewpoint.' },
  ],
  seo: {
    metaTitle: 'Websites, SEO and 3D Models for Interior Designers',
    metaDescription: 'Show your portfolio with a custom interior design website, reach local clients with SEO and online marketing or present room layouts with 3D interior models.',
  },
};

// Upgrade the original seed copy without replacing fields edited in the CMS.
export function withInteriorDefaults(industry) {
  if (industry?.slug !== interiorDesign.slug) return industry;
  const updated = { ...industry, seo: { ...industry.seo } };
  if (industry.shortDescription === 'Help prospective clients picture your work in their space. We build searchable portfolios and consultation forms that tell you about the project before the first call.') {
    updated.shortDescription = interiorDesign.shortDescription;
  }
  if (updated.seo.metaTitle === 'Digital Marketing for Interior Designers') updated.seo.metaTitle = interiorDesign.seo.metaTitle;
  if (updated.seo.metaDescription === 'Attract clients who fit your interior design studio with local SEO, a searchable project portfolio and consultation forms tailored to your design process.') {
    updated.seo.metaDescription = interiorDesign.seo.metaDescription;
  }
  return updated;
}

export function industryList({ data, meta }) {
  if (!Array.isArray(data)) throw new TypeError('Invalid industry list');
  // The updated catalog is authoritative, including when an editor unpublishes a page.
  return !meta?.catalogVersion && !meta?.hasNext && !data.some(({ slug }) => slug === interiorDesign.slug)
    ? [...data, interiorDesign] : data.map(withInteriorDefaults);
}

const covers = {
  construction: 'Construction professionals planning a building project on site',
  education: 'Two students working together on a laptop in a college library',
  healthcare: 'A physician talking with a patient in a sunlit clinic',
  ecommerce: 'A shop owner packing skincare orders at her workbench',
  'legal-services': 'An attorney listening to a client across a conference table',
  'real-estate': 'A modern home with a landscaped entrance at dusk',
  'hospitality-tourism': 'A boutique hotel courtyard with palm trees and a pool',
  'interior-design': 'A sunlit living room with a curved sofa, walnut table and olive armchair',
};

export function industryCover(industry) {
  const { slug, heroImage, coverMode, imageAlt, name } = industry;
  const hasCover = Object.hasOwn(covers, slug);
  if (heroImage?.url && (coverMode === 'upload' || !hasCover)) {
    return { src: heroImage.url, alt: imageAlt || name };
  }
  if (!hasCover) return { src: '/metlifedm-logo.webp', alt: 'MetlifeDM', logo: true };
  const path = '/images/industries/' + slug;
  return {
    src: path + '-1200.webp',
    srcSet: path + '-600.webp 600w, ' + path + '-1200.webp 1200w',
    alt: imageAlt || covers[slug],
  };
}

const plans = {
  'interior-design': [
    ['Plan the portfolio', 'Pick representative projects, the services you want to sell and the cities you serve. We map each search to a relevant page.'],
    ['Build and launch', 'Review the site on mobile, test the inquiry form and check that ads and local listings lead to the right pages.'],
    ['Review project fit', 'Compare search terms and campaign inquiries with consultations you actually booked. Use that feedback to refine the next campaign.'],
  ],
  construction: [
    ['Scope the work', 'Identify the trades, job sizes and service areas your crews can take on.'],
    ['Show the work', 'Build local search campaigns around real project pages and estimate requests.'],
    ['Review bids', 'Match calls and forms to site visits and bids to see which searches bring suitable jobs.'],
  ],
  healthcare: [
    ['Map patient needs', 'Identify the services and locations patients ask your front desk about most often.'],
    ['Simplify booking', 'Connect local searches to clear provider information and the right appointment option.'],
    ['Check the handoff', 'Review aggregate booking trends and ask staff where callers still get stuck.'],
  ],
  'real-estate': [
    ['Choose a market', 'Define the neighborhoods, property types and clients you want to reach.'],
    ['Connect listings', 'Link neighborhood guides to available homes and make tour requests easy on mobile.'],
    ['Follow the visits', 'Compare inquiry sources with scheduled showings and conversations with agents.'],
  ],
  ecommerce: [
    ['Study the cart', 'Follow shoppers from search to checkout to find where they hesitate.'],
    ['Improve product pages', 'Answer common questions about sizing, delivery and returns before checkout.'],
    ['Check sales', 'Compare product views, cart activity and completed orders across campaigns.'],
  ],
  education: [
    ['Choose programs', 'Set enrollment priorities around course dates, applicant needs and available places.'],
    ['Explain admissions', 'Bring requirements, deadlines and the next application step onto each program page.'],
    ['Review applications', 'Check which inquiries lead to campus visits or completed applications.'],
  ],
  'legal-services': [
    ['Define case fit', 'Identify the matters and jurisdictions your attorneys handle.'],
    ['Clarify intake', 'Connect plain-language practice pages to a clear consultation request.'],
    ['Review consultations', 'Use feedback from intake staff to refine topics and geographic targeting.'],
  ],
  'hospitality-tourism': [
    ['Plan the season', 'Identify open dates and the guest segments most likely to book them.'],
    ['Show the stay', 'Connect destination searches to room details, availability and your booking engine.'],
    ['Review reservations', 'Compare direct bookings with search traffic and adjust campaigns for the next season.'],
  ],
};

export function modelingWorkflow(industry) {
  if (industry.hideWorkflow) return [];
  return industry.modelingWorkflow?.length ? industry.modelingWorkflow : [
    { title: 'Confirm the brief', description: 'Share a dimensioned plan, ceiling heights and reference photos. We flag missing measurements and agree on viewpoints and file formats.' },
    { title: 'Review the layout', description: 'Check a draft model with simple surfaces. Mark changes to openings, furniture positions and proportions before we apply finishes.' },
    { title: 'Refine and deliver', description: 'Review the materials and lighting together. After the agreed revisions, receive the model and any presentation images included in your brief.' },
  ];
}

export function industryWorkflow(industry) {
  if (industry.hideWorkflow) return [];
  if (industry.workflow?.length) return industry.workflow;
  const steps = Object.hasOwn(plans, industry.slug) ? plans[industry.slug] : [
    ['Set priorities', 'Choose the customers and services that matter most to your business.'],
    ['Build the campaign', 'Connect search terms and ads to a page that answers your customers’ questions.'],
    ['Review outcomes', 'Compare inquiries with sales feedback and adjust the campaign.'],
  ];
  return steps.map(([title, description]) => ({ title, description }));
}
