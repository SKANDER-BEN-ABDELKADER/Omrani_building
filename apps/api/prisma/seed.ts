import { PrismaClient, EmploymentStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  const [positions, clientTypes, workTypes] = await Promise.all([
    prisma.position.createMany({
      data: [
        { name: 'gérant' },
        { name: 'responsable' },
        { name: 'plombier' },
        { name: 'electricien' }
      ],
      skipDuplicates: true
    }),
    prisma.clientType.createMany({
      data: [
        { name: 'Particulier' },
        { name: 'Entreprise' }
      ],
      skipDuplicates: true
    }),
    prisma.workType.createMany({
      data: [
        { name: 'Plomberie' },
        { name: 'Electricité' },
        { name: 'Maçonnerie' }
      ],
      skipDuplicates: true
    })
  ]);

  await prisma.employee.upsert({
    where: { cin: 'AA123456' },
    update: {},
    create: {
      firstName: 'Ali',
      lastName: 'Omrani',
      cin: 'AA123456',
      phone: '0600000000',
      status: EmploymentStatus.EN_SERVICE,
      hourlyRate: 30,
      cnssDeduction: 2,
      hoursWorked: 0
    }
  });

  await prisma.client.create({
    data: {
      firstName: 'Fatima',
      lastName: 'Zahra',
      phone: '0700000000',
      totalAmount: 10000,
      amountPaid: 0,
      remainingAmount: 10000
    }
  });

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
