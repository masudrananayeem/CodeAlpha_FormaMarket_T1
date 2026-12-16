import 'dotenv/config';
import { connectDB } from './config/db.js';
import Product from './models/Product.js';
import User from './models/User.js';

const products = [
  { name: 'The Quiet Form', slug: 'the-quiet-form', category: 'Art & Prints', price: 2400, description: 'A study in stillness, shape and negative space. Printed on archival matte paper with a soft, tactile finish.', image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1000&q=85', stock: 18, featured: true, artist: 'Mira Studio', edition: 'Limited edition · 01/100', tags: ['abstract', 'print', 'limited'] },
  { name: 'Soft Structure Tee', slug: 'soft-structure-tee', category: 'Apparel', price: 1850, description: 'An everyday canvas in heavyweight cotton. Relaxed proportions and a considered graphic made for repeat wear.', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000&q=85', stock: 32, featured: true, artist: 'Forma Objects', edition: 'Studio essential', tags: ['cotton', 'tee', 'apparel'] },
  { name: 'Fragments No. 04', slug: 'fragments-no-04', category: 'Art & Prints', price: 3200, description: 'Layered colour and imperfect geometry come together in this expressive archival art print.', image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1000&q=85', stock: 12, featured: true, artist: 'Ari Sen', edition: 'Limited edition · 04/75', tags: ['gallery', 'art', 'print'] },
  { name: 'Sculpted Form Vase', slug: 'sculpted-form-vase', category: 'Objects', price: 4600, description: 'A sculptural object for quiet corners. Each silhouette celebrates the beauty of handmade irregularity.', image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=1000&q=85', stock: 8, featured: true, artist: 'Form Objects', edition: 'Small batch', tags: ['ceramic', 'home', 'object'] },
  { name: 'Afterlight Tote', slug: 'afterlight-tote', category: 'Accessories', price: 1250, description: 'A generous carry-all with an artful print and a sturdy everyday construction.', image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=1000&q=85', stock: 25, featured: false, artist: 'Forma Objects', edition: 'Studio essential', tags: ['bag', 'everyday'] },
  { name: 'Colour Study 02', slug: 'colour-study-02', category: 'Art & Prints', price: 2800, description: 'A vivid composition exploring the emotional language of colour. Printed with rich, fade-resistant inks.', image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=1000&q=85', stock: 15, featured: false, artist: 'N. Rahman', edition: 'Limited edition · 02/80', tags: ['colour', 'abstract'] },
  { name: 'Everyday Layer Shirt', slug: 'everyday-layer-shirt', category: 'Apparel', price: 2950, description: 'A versatile layer with a relaxed fit, designed to move between everyday rituals and creative hours.', image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=1000&q=85', stock: 20, featured: false, artist: 'Forma Studio', edition: 'Studio essential', tags: ['shirt', 'apparel'] },
  { name: 'Linework Pendant', slug: 'linework-pendant', category: 'Accessories', price: 2100, description: 'A minimal sculptural pendant inspired by the movement of a single drawn line.', image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1000&q=85', stock: 10, featured: false, artist: 'Object No. 8', edition: 'Small batch', tags: ['jewelry', 'metal'] }
];
try {
  await connectDB();
  for (const product of products) {
    await Product.findOneAndUpdate({ slug: product.slug }, { $set: product }, { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true });
  }
  if (process.env.SEED_ADMIN_EMAIL && process.env.SEED_ADMIN_PASSWORD) {
    let admin = await User.findOne({ email: process.env.SEED_ADMIN_EMAIL.toLowerCase() });
    if (!admin) admin = new User({ email: process.env.SEED_ADMIN_EMAIL });
    admin.name = 'FORMA Market Admin';
    admin.password = process.env.SEED_ADMIN_PASSWORD;
    admin.role = 'admin';
    admin.isActive = true;
    await admin.save();
  }
  console.log(`Seeded or updated ${products.length} FORMA Market products.`);
} catch (error) { console.error(error); process.exitCode = 1; }
finally { const mongoose = await import('mongoose'); await mongoose.default.disconnect(); }
