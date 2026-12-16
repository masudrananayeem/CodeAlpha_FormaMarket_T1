import mongoose from 'mongoose';

const newsletterSubscriberSchema = new mongoose.Schema({
  email: { type: String, required: true, lowercase: true, trim: true, unique: true },
  source: { type: String, default: 'storefront' },
  status: { type: String, enum: ['subscribed', 'unsubscribed'], default: 'subscribed' }
}, { timestamps: true });
newsletterSubscriberSchema.index({ status:  1, createdAt: -1 });
export default mongoose.model('NewsletterSubscriber', newsletterSubscriberSchema);
