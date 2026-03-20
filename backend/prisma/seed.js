import bcrypt from 'bcrypt';
import prisma from '../src/config/prisma.js';



async function main() {

  // --- USERS ---
  const admin = await prisma.admin.create({

    data: {
      email: 'admin@gmail.com',
      password: await bcrypt.hash('password123', 10),
    }
  });


    console.log('✅ Admin créé');
  
  

  // --- Etages ---

  await prisma.etage.createMany({

    data: [

    { nom: 'RDC', description: 'Rez-de-chaussée' },
    { nom: 'Étage 1', description: 'Premier étage' },
    { nom: 'Étage 2', description: 'Deuxième étage' },
    { nom: 'Étage 3', description: 'Troisième étage' },
    { nom: 'Rooftop', description: '14ème étage — Vue panoramique' },

    ]
  });

  console.log('✅ Étages créés');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
