import mongoose from 'mongoose';
import { toSlug } from '../utils/helpers.js';

const { Schema } = mongoose;

const workflowField = {
  type: [new Schema({
    title: { type: String, required: true, trim: true, maxlength: 60 },
    description: { type: String, required: true, trim: true, maxlength: 220 },
  }, { _id: false })],
  validate: [(steps) => Array.isArray(steps) && steps.length <= 6 && steps.every(Boolean), 'Use up to six workflow steps'],
};

const industrySchema = new Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, unique: true, index: true },
    shortDescription: { type: String, required: true, maxlength: 400 },
    description: String,

    icon: String,
    heroImage: { url: String, publicId: String },
    coverMode: { type: String, enum: ['editorial', 'upload'], default: 'editorial' },
    imageAlt: { type: String, trim: true, maxlength: 180 },
    ctaLabel: { type: String, trim: true, maxlength: 48 },
    ctaPath: { type: String, trim: true, enum: ['', '/consultation', '/contact', '/services'] },
    workflowTitle: { type: String, trim: true, maxlength: 90 },
    hideWorkflow: { type: Boolean, default: false },
    workflow: workflowField,
    modelingWorkflow: workflowField,
    illustration: String,

    challenges: [{ title: String, description: String }],
    solutions: [{ title: String, description: String, icon: String }],
    recommendedServices: [{ type: Schema.Types.ObjectId, ref: 'Service' }],
    caseStudies: [{ type: Schema.Types.ObjectId, ref: 'CaseStudy' }],

    stats: [{ label: String, value: String }],

    isFeatured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0 },

    seo: {
      metaTitle: String,
      metaDescription: String,
      keywords: [String],
      ogImage: String,
      schemaJson: Schema.Types.Mixed,
    },
  },
  { timestamps: true }
);

industrySchema.pre('save', function (next) {
  if (this.isModified('name') && !this.slug) this.slug = toSlug(this.name);
  next();
});

const Industry = mongoose.model('Industry', industrySchema);
export default Industry;
