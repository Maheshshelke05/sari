import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("database.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    category TEXT,
    fabric TEXT,
    color TEXT,
    blouse_info TEXT,
    stock INTEGER DEFAULT 10,
    images TEXT, -- JSON array of image URLs
    is_sold_out BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    pincode TEXT NOT NULL,
    total_amount REAL NOT NULL,
    status TEXT DEFAULT 'pending',
    items TEXT, -- JSON array of ordered items
    payment_method TEXT,
    payment_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed data if empty
const productCount = db.prepare("SELECT COUNT(*) as count FROM products").get() as { count: number };
if (productCount.count === 0) {
  const seedProducts = [
    {
      name: "Navari Saree Marathi Look",
      description: "Traditional Marathi Navari saree with authentic draping style.",
      price: 8500,
      category: "Navari",
      fabric: "Cotton Silk",
      color: "Traditional",
      blouse_info: "Included",
      images: JSON.stringify(["/img/Our Collection/Navari Saree Marathi Look.jpg", "/img/Our Collection/Navari Saree Marathi Look.jpg"]),
    },
    {
      name: "Wedding Collection Saree",
      description: "Premium wedding saree with elegant design and rich fabric.",
      price: 15000,
      category: "Wedding",
      fabric: "Pure Silk",
      color: "Royal",
      blouse_info: "Unstitched blouse piece included",
      images: JSON.stringify(["/img/Our Collection/fotographiya-wedding-9371895_1920.jpg", "/img/Our Collection/fotographiya-wedding-9371895_1920 (1).jpg"]),
    },
    {
      name: "Designer Silk Saree",
      description: "Beautiful designer silk saree perfect for festive occasions.",
      price: 12000,
      category: "Designer",
      fabric: "Pure Silk",
      color: "Elegant",
      blouse_info: "Contrast blouse piece included",
      images: JSON.stringify(["/img/Our Collection/unnatisilks-saree-360376_1920.jpg", "/img/Our Collection/unnatisilks-sari-358317_1920.jpg"]),
    },
    {
      name: "Traditional Silk Saree",
      description: "Classic traditional silk saree with timeless elegance.",
      price: 10000,
      category: "Traditional",
      fabric: "Silk",
      color: "Classic",
      blouse_info: "Running blouse piece",
      images: JSON.stringify(["/img/Our Collection/unnatisilks-woman-362754_1920.jpg", "/img/Our Collection/unnatisilks-sari-358317_1920.jpg"]),
    },
    {
      name: "Premium Gold Jewellery Set",
      description: "Exquisite gold jewellery set perfect for weddings and special occasions.",
      price: 25000,
      category: "Jewellery",
      fabric: "Gold",
      color: "Golden",
      blouse_info: "Complete Set",
      images: JSON.stringify(["/img/jewellery/1.jpg", "/img/jewellery/1.jpg"]),
    },
    {
      name: "Designer Jewellery Collection",
      description: "Beautiful designer jewellery collection with intricate craftsmanship.",
      price: 18000,
      category: "Jewellery",
      fabric: "Premium Metal",
      color: "Multi-color",
      blouse_info: "Complete Set",
      images: JSON.stringify(["/img/jewellery/2.jpg", "/img/jewellery/2.jpg"]),
    },
  ];
} else {
  // Update existing products with new images
  db.prepare("DELETE FROM products").run();
  const seedProducts = [
    {
      name: "Navari Saree Marathi Look",
      description: "Traditional Marathi Navari saree with authentic draping style.",
      price: 8500,
      category: "Navari",
      fabric: "Cotton Silk",
      color: "Traditional",
      blouse_info: "Included",
      images: JSON.stringify(["/img/Our Collection/Navari Saree Marathi Look.jpg", "/img/Our Collection/Navari Saree Marathi Look.jpg"]),
    },
    {
      name: "Wedding Collection Saree",
      description: "Premium wedding saree with elegant design and rich fabric.",
      price: 15000,
      category: "Wedding",
      fabric: "Pure Silk",
      color: "Royal",
      blouse_info: "Unstitched blouse piece included",
      images: JSON.stringify(["/img/Our Collection/fotographiya-wedding-9371895_1920.jpg", "/img/Our Collection/fotographiya-wedding-9371895_1920 (1).jpg"]),
    },
    {
      name: "Designer Silk Saree",
      description: "Beautiful designer silk saree perfect for festive occasions.",
      price: 12000,
      category: "Designer",
      fabric: "Pure Silk",
      color: "Elegant",
      blouse_info: "Contrast blouse piece included",
      images: JSON.stringify(["/img/Our Collection/unnatisilks-saree-360376_1920.jpg", "/img/Our Collection/unnatisilks-sari-358317_1920.jpg"]),
    },
    {
      name: "Traditional Silk Saree",
      description: "Classic traditional silk saree with timeless elegance.",
      price: 10000,
      category: "Traditional",
      fabric: "Silk",
      color: "Classic",
      blouse_info: "Running blouse piece",
      images: JSON.stringify(["/img/Our Collection/unnatisilks-woman-362754_1920.jpg", "/img/Our Collection/unnatisilks-sari-358317_1920.jpg"]),
    },
    {
      name: "Premium Gold Jewellery Set",
      description: "Exquisite gold jewellery set perfect for weddings and special occasions.",
      price: 25000,
      category: "Jewellery",
      fabric: "Gold",
      color: "Golden",
      blouse_info: "Complete Set",
      images: JSON.stringify(["/img/jewellery/1.jpg", "/img/jewellery/1.jpg"]),
    },
    {
      name: "Designer Jewellery Collection",
      description: "Beautiful designer jewellery collection with intricate craftsmanship.",
      price: 18000,
      category: "Jewellery",
      fabric: "Premium Metal",
      color: "Multi-color",
      blouse_info: "Complete Set",
      images: JSON.stringify(["/img/jewellery/2.jpg", "/img/jewellery/2.jpg"]),
    },
  ];

  const insert = db.prepare(`
    INSERT INTO products (name, description, price, category, fabric, color, blouse_info, images)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  for (const p of seedProducts) {
    insert.run(p.name, p.description, p.price, p.category, p.fabric, p.color, p.blouse_info, p.images);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // Serve static files (images)
  app.use('/img', express.static(path.join(__dirname, 'img')));

  // API Routes
  app.get("/api/products", (req, res) => {
    const products = db.prepare("SELECT * FROM products ORDER BY created_at DESC").all();
    res.json(products.map((p: any) => ({ ...p, images: JSON.parse(p.images) })));
  });

  app.get("/api/products/:id", (req, res) => {
    const product = db.prepare("SELECT * FROM products WHERE id = ?").get(req.params.id) as any;
    if (product) {
      res.json({ ...product, images: JSON.parse(product.images) });
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  });

  app.post("/api/orders", (req, res) => {
    const { customer_name, customer_email, customer_phone, address, city, state, pincode, total_amount, items, payment_method } = req.body;
    const result = db.prepare(`
      INSERT INTO orders (customer_name, customer_email, customer_phone, address, city, state, pincode, total_amount, items, payment_method)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(customer_name, customer_email, customer_phone, address, city, state, pincode, total_amount, JSON.stringify(items), payment_method);
    
    res.json({ id: result.lastInsertRowid, status: "success" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
