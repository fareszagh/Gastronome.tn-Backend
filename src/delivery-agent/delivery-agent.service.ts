import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class DeliveryAgentService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.DeliveryAgentCreateInput) {
    return this.prisma.deliveryAgent.create({ data });
  }

  async findAll() {
    return this.prisma.deliveryAgent.findMany();
  }

  async findOne(id: string) {
    return this.prisma.deliveryAgent.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.DeliveryAgentUpdateInput) {
    return this.prisma.deliveryAgent.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.deliveryAgent.delete({ where: { id } });
  }
}
