import prisma from '../config/prisma.js';
import { resaStatus } from '@prisma/client';

// GET toutes les réservations
export const getReservations = async (req, res) => {
    try {
        const reservations = await prisma.reservation.findMany({
            include: {
                salle: {
                    include: { etage: true }
                }
            },
            orderBy: { dateDebut: 'asc' }
        });
        res.json(reservations);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// GET réservations d'une salle
export const getReservationsBySalle = async (req, res) => {
    try {
        const reservations = await prisma.reservation.findMany({
            where: {
                salleId: parseInt(req.params.salleId),
                statut: { not: resaStatus.ANNULEE }
            },
            orderBy: { dateDebut: 'asc' }
        });
        res.json(reservations);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// POST créer une réservation
export const createReservation = async (req, res) => {
    try {
        const {
            salleId,
            clientNom,
            clientEmail,
            clientTel,
            nbPersonnes,
            dateDebut,
            dateFin,
            notes
        } = req.body;

        // Vérifier si la salle est disponible sur ce créneau
        const conflit = await prisma.reservation.findFirst({
            where: {
                salleId: parseInt(salleId),
                statut: { not: resaStatus.ANNULEE },
                dateDebut: { lt: new Date(dateFin) },
                dateFin: { gt: new Date(dateDebut) }
            }
        });

        if (conflit) {
            return res.status(409).json({ message: 'Ce créneau est déjà réservé' });
        }

        const reservation = await prisma.reservation.create({
            data: {
                salleId: parseInt(salleId),
                clientNom,
                clientEmail,
                clientTel,
                nbPersonnes: parseInt(nbPersonnes),
                dateDebut: new Date(dateDebut),
                dateFin: new Date(dateFin),
                statut: resaStatus.CONFIRMEE,
                notes
            },
            include: {
                salle: {
                    include: { etage: true }
                }
            }
        });

        res.status(201).json({
            message: 'Réservation créée',
            reservation
        });

    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// PUT modifier le statut d'une réservation
export const updateStatut = async (req, res) => {
    try {
        const { statut } = req.body;

        const reservation = await prisma.reservation.update({
            where: { id: parseInt(req.params.id) },
            data: { statut }
        });

        res.json({
            message: 'Statut mis à jour',
            reservation
        });

    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// DELETE annuler une réservation
export const annulerReservation = async (req, res) => {

    try {
        const reservation = await prisma.reservation.update({
            where: { id: parseInt(req.params.id) },
            data: { statut: resaStatus.ANNULEE }
        });

        res.json({

            message: 'Réservation annulée',
            reservation
            
        });

    } catch (error) {

        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};


// GET disponibilité d'une salle pour une date

export const getDisponibilite = async (req, res) => {
  try {
    const { salleId, date } = req.params;

    const HEURE_OUVERTURE = 7;
    const HEURE_FERMETURE = 21;

    // Début et fin de la journée en UTC+3 Madagascar
    const debutJournee = new Date(`${date}T00:00:00.000+03:00`);
    const finJournee = new Date(`${date}T23:59:59.000+03:00`);

    // Récupère toutes les réservations de cette salle pour cette date
    const reservations = await prisma.reservation.findMany({
      where: {
        salleId: parseInt(salleId),
        statut: { not: resaStatus.ANNULEE },
        dateDebut: { gte: debutJournee },
        dateFin: { lte: finJournee }
      }
    });

    // Génère les créneaux
    const creneaux = [];
    for (let h = HEURE_OUVERTURE; h < HEURE_FERMETURE; h++) {
      const debut = new Date(`${date}T${String(h).padStart(2, '0')}:00:00.000+03:00`);
      const fin = new Date(`${date}T${String(h + 1).padStart(2, '0')}:00:00.000+03:00`);

      const reservation = reservations.find(r => {
        const rDebut = new Date(r.dateDebut);
        const rFin = new Date(r.dateFin);
        return debut < rFin && fin > rDebut;
      });

      creneaux.push({
        heure: `${String(h).padStart(2, '0')}:00`,
        heureDebut: debut.toISOString(),
        heureFin: fin.toISOString(),
        libre: !reservation,
        clientNom: reservation?.clientNom || null,
        clientTel: reservation?.clientTel || null,
        reservationId: reservation?.id || null
      });
    }

    res.json({
      date,
      salleId: parseInt(salleId),
      creneaux
    });

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};