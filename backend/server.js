const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Risk = require("./models/Risk");
const User = require("./models/User");
const Hospital = require("./models/Hospital");
const data = require("./data/hospitals.json");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/meddebt")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ DB Error:", err));

  app.get("/history/:userId", async (req, res) => {
  try {
    const data = await Risk.find({ userId: req.params.userId })
      .sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed" });
  }
});
// test route
app.get("/", (req, res) => {
  res.send("Backend working 🚀");
});

app.get("/seed", async (req, res) => {
  try {
    await Hospital.deleteMany();
    await Hospital.insertMany(data);
    res.send("Data Imported ✅");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error importing data");
  }
});

app.get("/search", async (req, res) => {
  try {
    const query = req.query.q || "";

    const hospitals = await Hospital.find();

    const filtered = hospitals.filter((h) => {
      const name = h.name || "";
      const location = h.location || "";
      const treatment = h.treatment || "";

      return (
        name.toLowerCase().includes(query.toLowerCase()) ||
        location.toLowerCase().includes(query.toLowerCase()) ||
        treatment.toLowerCase().includes(query.toLowerCase())
      );
    });

    // ✅ GROUP SAME HOSPITALS
    const grouped = {};

    filtered.forEach((h) => {
      if (!grouped[h.name]) {
        grouped[h.name] = {
          name: h.name,
          location: h.location,
          type: h.type,
          treatments: [],
        };
      }

      grouped[h.name].treatments.push({
        name: h.treatment,
        cost: h.cost,
      });
    });

    res.json(Object.values(grouped));

  } catch (error) {
    res.status(500).json({ error: "Search failed" });
  }
});

app.get("/hospitals", async (req, res) => {
  const data = await Hospital.find();

  const grouped = {};

  data.forEach(h => {
    if (!grouped[h.name]) {
      grouped[h.name] = {
        name: h.name,
        location: h.location,
        type: h.type,
        treatments: []
      };
    }

    grouped[h.name].treatments.push({
      name: h.treatment,
      cost: h.cost
    });
  });

  res.json(Object.values(grouped));
});

// signup route
app.post("/signup", async (req, res) => {
  console.log("📩 Signup Request:", req.body);
  try {
    const { name, email, password } = req.body;

    const user = new User({ name, email, password });
    await user.save();

    res.json({ message: "User created successfully" });

  } catch (error) {
    res.status(500).json({ error: "Signup failed" });
  }
});



// login route
app.post("/login", async (req, res) => {
  app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful", user });

  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
});
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful", user });

  } catch (error) {
    res.status(500).json({ error: "Login failed" });
  }
});

// main API
app.post("/predict", async (req, res) => {
  try {
    console.log("🔥 Incoming:", req.body);

    const { income, expenses, emi, savings, oop, userId } = req.body;

    // ✅ Safety check (important)
    if (!userId) {
      return res.status(400).json({ error: "User not logged in" });
    }

    const inc = Number(income || 0);
    const exp = Number(expenses || 0);
    const e = Number(emi || 0);
    const sav = Number(savings || 0);
    const out = Number(oop || 0);

    const total = exp + e;
    const surplus = inc - total;

    let score = 20;

    if (total > inc * 0.6) score = 85;
    else if (total > inc * 0.4) score = 65;
    else if (total > inc * 0.2) score = 40;

    if (surplus < 0) score += 10;
    if (sav < out) score += 5;

    if (score > 100) score = 100;

    let risk = "Low";
    if (score > 70) risk = "High";
    else if (score > 40) risk = "Medium";

    const newRisk = new Risk({
      income: inc,
      expenses: exp,
      emi: e,
      savings: sav,
      oop: out,
      riskScore: score,
      riskLevel: risk,
      userId: userId   // ✅ user linked
    });

    await newRisk.save();

    console.log("✅ Saved:", newRisk);

    res.json({ score, risk });

  } catch (error) {
    console.error("❌ Predict Error:", error);
    res.status(500).json({ error: "Server error" });
  }
});

// start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});