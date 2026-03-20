import express from "express";
import cors from "cors";

import  authRoutes  from "./routes/auth.routes.js"
import  etagesRoutes  from "./routes/etages.routes.js"
import  sallesRoutes  from "./routes/salles.routes.js"
import  reservationsRoutes from  "./routes/reservations.routes.js"

const app = express();


// Middlewares globaux
app.use(express.json());


 app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/etages', etagesRoutes);
app.use('/api/salles', sallesRoutes);
app.use('/api/reservations', reservationsRoutes);

// Route de test
app.get('/', (req, res) => {
  res.json({ message: 'Carlton Reservation API is running ✅' });
});

export default app