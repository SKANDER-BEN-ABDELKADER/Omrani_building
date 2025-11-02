import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class EmployeesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(unpaidOnly: boolean) {
    if (unpaidOnly) {
      // Simplified: unpaid when hoursWorked > 0
      return this.prisma.employee.findMany({ where: { hoursWorked: { gt: 0 } } });
    }
    return this.prisma.employee.findMany();
  }

  findOne(id: string) {
    return this.prisma.employee.findUnique({
      where: { id },
      include: { payments: true, advances: true }
    });
  }

  create(dto: any) {
    return this.prisma.employee.create({ data: dto });
  }

  update(id: string, dto: any) {
    return this.prisma.employee.update({ where: { id }, data: dto });
  }

  async pointage(id: string, present: boolean) {
    if (!present) return { ok: true };
    return this.prisma.employee.update({
      where: { id },
      data: { hoursWorked: { increment: 8 } }
    });
  }

  async pay(id: string, amount: string, notes?: string) {
    const amt = new Prisma.Decimal(amount);
    await this.prisma.employeePayment.create({
      data: { employeeId: id, amount: amt, notes }
    });
    return { ok: true };
  }

  async advance(id: string, amount: string, notes?: string) {
    const amt = new Prisma.Decimal(amount);
    await this.prisma.employeeAdvance.create({
      data: { employeeId: id, amount: amt, notes }
    });
    return { ok: true };
  }
}


