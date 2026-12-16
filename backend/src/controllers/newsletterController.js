import NewsletterSubscriber from '../models/NewsletterSubscriber.js';

export async function subscribe(req, res) {
  const email = String(req.body.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email address.' });
  const subscriber = await NewsletterSubscriber.findOneAndUpdate(
    { email },
    { $set: { status: 'subscribed', source: 'storefront' }, $setOnInsert: { email } },
    { new: true, upsert: true, runValidators: true }
  );
  res.status(200).json({ message: 'You are on the list. Watch your inbox for studio notes.', subscriber: { email: subscriber.email, status: subscriber.status } });
}
