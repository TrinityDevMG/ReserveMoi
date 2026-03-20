import prisma from '../config/prisma.js';

// GET tous les étages
export const getEtages = async (req, res) => {
  try {
    const etages = await prisma.etage.findMany({
      include: {
        salles: true  // inclut les salles de chaque étage
      }
    });
    res.json(etages);
  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message });
  }
};

