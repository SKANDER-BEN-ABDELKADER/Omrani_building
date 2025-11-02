import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ClientsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.client.findMany();
  }

  findOne(id: string) {
    return this.prisma.client.findUnique({
      where: { id },
      include: { transactions: true, cashOperations: true }
    });
  }

  create(dto: any) {
    return this.prisma.client.create({ data: dto });
  }

  update(id: string, dto: any) {
    return this.prisma.client.update({ where: { id }, data: dto });
  }
}


