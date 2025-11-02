import { Injectable } from '@nestjs/common';
import { Prisma, CashOperationType, CashRegister } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class FinanceService {
  constructor(private readonly prisma: PrismaService) {}

  async getBalance(register: 'GENERALE' | 'TRAVAUX') {
    const reg = register as CashRegister;
    const [withdrawSum, allocateSum] = await Promise.all([
      this.prisma.cashOperation.aggregate({
        where: { register: reg, type: CashOperationType.WITHDRAW },
        _sum: { amount: true }
      }),
      this.prisma.cashOperation.aggregate({
        where: { register: reg, type: CashOperationType.ALLOCATE },
        _sum: { amount: true }
      })
    ]);
    const w = withdrawSum._sum.amount ?? new Prisma.Decimal(0);
    const a = allocateSum._sum.amount ?? new Prisma.Decimal(0);
    return { register, balance: w.minus(a) };
  }

  getHistory(register: 'GENERALE' | 'TRAVAUX') {
    const reg = register as CashRegister;
    return this.prisma.cashOperation.findMany({ where: { register: reg }, orderBy: { date: 'desc' } });
  }

  async withdraw(body: { register: 'GENERALE' | 'TRAVAUX'; amount: string; source: string; notes?: string }) {
    return this.prisma.cashOperation.create({
      data: {
        register: body.register as CashRegister,
        type: CashOperationType.WITHDRAW,
        amount: new Prisma.Decimal(body.amount),
        sourceRecipient: body.source,
        notes: body.notes
      }
    });
  }

  async allocate(body: { register: 'GENERALE' | 'TRAVAUX'; amount: string; recipient: string; notes?: string }) {
    return this.prisma.cashOperation.create({
      data: {
        register: body.register as CashRegister,
        type: CashOperationType.ALLOCATE,
        amount: new Prisma.Decimal(body.amount),
        sourceRecipient: body.recipient,
        notes: body.notes
      }
    });
  }
}


