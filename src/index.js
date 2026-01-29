require("dotenv").config({ path: ".env.local" });

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

// --- Mongo connection (cached for serverless) ---
let cached = global.__mongoose_conn;
if (!cached) cached = global.__mongoose_conn = { conn: null, promise: null };

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("Missing MONGODB_URI environment variable");
    }

    cached.promise = mongoose.connect(uri, {
      // Mongoose 8 uses sane defaults; options kept minimal.
      serverSelectionTimeoutMS: 10000
    }).then((m) => m);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

// --- Lead model ---
const LeadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const Lead = mongoose.models.Lead || mongoose.model("Lead", LeadSchema);

// --- Helpers ---
function normalizeUSPhone(input) {
  const raw = String(input || "").trim();

  // Allow:git push --set-upstream origin main
  //  - +1XXXXXXXXXX (E.164)
  //  - 1XXXXXXXXXX
  //  - (XXX) XXX-XXXX / XXX-XXX-XXXX / XXX XXX XXXX
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  if (digits.length === 10) return `+1${digits}`;
  return null;
}

// --- API routes ---
app.get("/api/health", (req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.post("/api/leads", async (req, res) => {
  try {
    await connectDB();

    const name = String(req.body?.name || "").trim();
    const phoneNormalized = normalizeUSPhone(req.body?.phone);

    if (!name) return res.status(400).json({ error: "Name is required" });
    if (!phoneNormalized) {
      return res.status(400).json({
        error: "Phone must be a valid United States number (10 digits), e.g. (415) 555-1234 or +14155551234"
      });
    }

    const lead = await Lead.create({ name, phone: phoneNormalized });
    res.status(201).json({ ok: true, lead: { id: lead._id, name: lead.name, phone: lead.phone } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Important on Vercel: export the app (do NOT always listen)
module.exports = app;

// Optional local server (useful for quick testing without Vercel dev)
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`API running on http://localhost:${port}`));
}
