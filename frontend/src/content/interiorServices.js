export const interiorServices = [
  {
    id: 'studio-website',
    title: 'Website design, SEO and online marketing',
    summary: 'We build websites for interior designers and connect portfolio pages to local search, Google Ads and social media campaigns.',
    subject: 'Interior design website, SEO and online marketing',
    interests: ['web_development', 'seo', 'local_seo'],
    prompt: 'Which cities do you serve? Tell us about your current site, the work you want to feature and the projects you want to attract.',
  },
  {
    id: 'room-model',
    title: '3D interior modeling and visualization',
    summary: 'We turn room measurements, plans and finish selections into 3D models that help designers and clients compare layouts before installation.',
    subject: '3D model for an interior design project',
    interests: ['3d_modeling'],
    prompt: 'Which rooms should we model? Tell us about the plans you have, the views or files you need and your next presentation date.',
  },
];

export const interiorQuestions = [
  {
    question: 'Can I hire you for just one of the two services?',
    answer: 'Yes. If you already have a website and need a model for a client meeting, send us the room brief. If your studio has completed projects to photograph, we can build the site and plan your campaigns using those images.',
  },
  {
    question: 'Can you improve my existing portfolio without rebuilding the site?',
    answer: 'We can start with one project page. We check how quickly the gallery loads on a phone, whether visitors can find related work and how many steps it takes to request a consultation. Those findings help us decide which changes are worth making on your current platform.',
  },
  {
    question: 'How do you reach people near my studio?',
    answer: 'We start with the locations you actually serve. For example, a kitchen renovation page can feature a nearby project, explain the scope and link to an inquiry form. We use location details you have permission to publish and keep private addresses off the page.',
  },
  {
    question: 'Can we start a 3D model with a sketch?',
    answer: 'A sketch with measurements and photos is a useful starting point. Mark the walls, doors, windows and fixed features. We will tell you which dimensions still need confirmation. A visual model is for design review. Your project team should verify measurements on site before ordering or building.',
  },
  {
    question: 'What is the difference between a model and a rendering?',
    answer: 'A 3D model contains the room geometry and objects. A rendering is an image from a chosen viewpoint. If your team needs to edit the model, tell us the software and version you use so we can agree on a compatible file format before quoting.',
  },
  {
    question: 'What affects the quote and turnaround time?',
    answer: 'For a website, we look at the number of project pages, available copy and photos, integrations and campaign scope. For modeling, we look at room count, custom furniture, finish detail, camera views and revisions. Share your launch or presentation date so we can agree on review dates and deliverables.',
  },
];

export const interiorSchemas = [
  ...interiorServices.map(({ title, summary }) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: title,
    description: summary,
    brand: { '@type': 'Brand', name: 'MetlifeDM' },
  })),
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: interiorQuestions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  },
];
