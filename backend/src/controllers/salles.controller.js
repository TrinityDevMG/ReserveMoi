import prisma from '../config/prisma.js';

// GET toutes les salles
export const getSalles = async (req, res) => {
    try {
        const { etageId, taille, capacite } = req.query;

        const filters = {};

        if (etageId) filters.etageId = parseInt(etageId);
        if (taille) filters.taille = taille;
        if (capacite) filters.capacite = { gte: parseInt(capacite) };

        const salles = await prisma.salle.findMany({
            where: filters,
            include: { etage: true }
        });

        res.json(salles);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

// GET une salle par ID
export const getSalleById = async (req, res) => {
    try {
        const salle = await prisma.salle.findUnique({
            where: { id: parseInt(req.params.id) },
            include: { etage: true }
        });

        if (!salle) {
            return res.status(404).json({ message: 'Salle non trouvée' });
        }

        res.json(salle);
    } catch (error) {
        res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
};

