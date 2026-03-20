import express from "express";
import { annulerReservation, createReservation, getDisponibilite, getReservations, getReservationsBySalle, updateStatut } from "../controllers/reservations.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
const router = express.Router();

router.get('/', verifyToken, getReservations);
router.get('/salle/:salleId', verifyToken, getReservationsBySalle);
router.post('/', verifyToken, createReservation);
router.put('/:id/statut', verifyToken, updateStatut);
router.delete('/:id', verifyToken, annulerReservation);
router.get('/disponibilite/:salleId/:date', verifyToken, getDisponibilite); 

export default router
