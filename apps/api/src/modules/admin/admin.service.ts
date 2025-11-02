import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  listPositions() { return this.prisma.position.findMany(); }
  createPosition(dto: any) { return this.prisma.position.create({ data: dto }); }
  updatePosition(id: string, dto: any) { return this.prisma.position.update({ where: { id }, data: dto }); }
  deletePosition(id: string) { return this.prisma.position.delete({ where: { id } }); }

  listClientTypes() { return this.prisma.clientType.findMany(); }
  createClientType(dto: any) { return this.prisma.clientType.create({ data: dto }); }
  updateClientType(id: string, dto: any) { return this.prisma.clientType.update({ where: { id }, data: dto }); }
  deleteClientType(id: string) { return this.prisma.clientType.delete({ where: { id } }); }

  listWorkTypes() { return this.prisma.workType.findMany(); }
  createWorkType(dto: any) { return this.prisma.workType.create({ data: dto }); }
  updateWorkType(id: string, dto: any) { return this.prisma.workType.update({ where: { id }, data: dto }); }
  deleteWorkType(id: string) { return this.prisma.workType.delete({ where: { id } }); }
}


