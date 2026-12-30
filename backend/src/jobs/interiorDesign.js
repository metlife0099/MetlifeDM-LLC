import Industry from '../models/Industry.model.js';

export const interiorDesign = {
  name: 'Interior Design',
  slug: 'interior-design',
  icon: '✧',
  order: 7,
  isPublished: true,
  shortDescription: 'We build portfolio websites and create 3D room models for interior designers. Reach local clients through SEO and online marketing or show a client how a proposed space could look before they commit.',
  description: '<h2>From concept to published project</h2><p>Imagine a homeowner choosing between a larger kitchen island and more room around the dining table. Two views from the same angle can help the family compare the options.</p><p>After installation, pair approved photos with the original concept on your website. Explain which layout the family chose and why. A visitor planning a similar remodel can see how you make decisions and request a consultation.</p>',
  challenges: [
    { title: 'Beautiful photos with little context', description: 'A visitor can see the finishes but may have no idea whether you designed the layout, sourced the furniture or managed the renovation.' },
    { title: 'Inquiries outside your scope', description: 'A request for a single paint color can land in the same inbox as a full renovation. Your team spends time sorting out the difference.' },
    { title: 'Floor plans feel abstract', description: 'A client can read the dimensions of a sectional and still struggle to picture how much of the room it will occupy.' },
  ],
  solutions: [
    { title: 'Portfolio pages with a story', description: 'Pair finished rooms with the original brief, design decisions and details of the services your studio provided.' },
    { title: 'Local search for design studios', description: 'Connect project pages to relevant service areas while keeping client names and street addresses private.' },
    { title: 'Room models for client reviews', description: 'Place the proposed furniture in a model of the room and compare options from the doorway or a seated viewpoint.' },
  ],
  seo: {
    metaTitle: 'Websites, SEO and 3D Models for Interior Designers',
    metaDescription: 'Show your portfolio with a custom interior design website, reach local clients with SEO and online marketing or present room layouts with 3D interior models.',
  },
};

// Record completion separately so deleting or renaming the industry stays permanent.
export async function addInteriorDesignOnce(db) {
  const migrations = db.collection('contentMigrations');
  const key = { _id: 'add-interior-design-v1' };
  if (await migrations.findOne(key)) return;
  const { slug, name } = interiorDesign;
  await Industry.updateOne(
    { $or: [{ slug }, { name }] },
    { $setOnInsert: { ...interiorDesign, createdAt: new Date(), updatedAt: new Date() } },
    { upsert: true, timestamps: false, runValidators: true }
  );
  await migrations.updateOne(key, { $setOnInsert: { appliedAt: new Date() } }, { upsert: true });
}
