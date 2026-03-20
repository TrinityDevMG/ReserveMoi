import prisma from "../src/config/prisma.js";


async function main() {

  const rdc     = await prisma.etage.findFirst({ where: { nom: 'RDC' } });
  const etage1  = await prisma.etage.findFirst({ where: { nom: 'Étage 1' } });
  const etage2  = await prisma.etage.findFirst({ where: { nom: 'Étage 2' } });
  const etage3  = await prisma.etage.findFirst({ where: { nom: 'Étage 3' } });
  const rooftop = await prisma.etage.findFirst({ where: { nom: 'Rooftop' } });

  await prisma.salle.createMany({
    data: [
      // RDC
      { nom: 'Ravinala', capacite: 500, taille: 'grande', tarif: 500000, etageId: rdc.id, photo: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800' },
      { nom: 'Baobab', capacite: 300, taille: 'grande', tarif: 350000, etageId: rdc.id, photo: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800' },
      { nom: 'Ylang', capacite: 20, taille: 'petite', tarif: 50000, etageId: rdc.id, photo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800' },

      // Étage 1
      { nom: 'Valiha A', capacite: 150, taille: 'grande', tarif: 200000, etageId: etage1.id, photo: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=800' },
      { nom: 'Valiha B', capacite: 150, taille: 'grande', tarif: 200000, etageId: etage1.id, photo: 'https://images.unsplash.com/photo-1462826303086-329426d1aef5?w=800' },
      { nom: 'Jasmin', capacite: 15, taille: 'petite', tarif: 40000, etageId: etage1.id, photo: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800' },
      { nom: 'Orchidée', capacite: 15, taille: 'petite', tarif: 40000, etageId: etage1.id, photo: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800' },

      // Étage 2
      { nom: 'Roi', capacite: 200, taille: 'grande', tarif: 250000, etageId: etage2.id, photo: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800' },
      { nom: 'Reine', capacite: 200, taille: 'grande', tarif: 250000, etageId: etage2.id, photo: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800' },
      { nom: 'Perle', capacite: 10, taille: 'petite', tarif: 35000, etageId: etage2.id, photo: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800' },
      { nom: 'Corail', capacite: 10, taille: 'petite', tarif: 35000, etageId: etage2.id, photo: 'https://images.unsplash.com/photo-1572025442646-866d16c84a54?w=800' },

      // Étage 3
      { nom: 'Executive A', capacite: 100, taille: 'grande', tarif: 150000, etageId: etage3.id, photo: 'https://images.unsplash.com/photo-1416339306562-f3d12fefd36f?w=800' },
      { nom: 'Executive B', capacite: 100, taille: 'grande', tarif: 150000, etageId: etage3.id, photo: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800' },
      { nom: 'Saphir', capacite: 8, taille: 'petite', tarif: 30000, etageId: etage3.id, photo: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800' },
      { nom: 'Émeraude', capacite: 8, taille: 'petite', tarif: 30000, etageId: etage3.id, photo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800' },

      // Rooftop
      { nom: 'Toit de Tana', capacite: 250, taille: 'grande', tarif: 400000, etageId: rooftop.id, photo: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800' },
      { nom: 'Horizon', capacite: 20, taille: 'petite', tarif: 80000, etageId: rooftop.id, photo: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800' },
    ]
  });

  console.log('✅ Salles créées');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });