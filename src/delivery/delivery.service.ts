import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class DeliveryService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.DeliveryCreateInput) {
    return this.prisma.delivery.create({ data });
  }

  async findAll() {
    return this.prisma.delivery.findMany();
  }

  async findOne(id: string) {
    return this.prisma.delivery.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.DeliveryUpdateInput) {
    return this.prisma.delivery.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.delivery.delete({ where: { id } });
  }
}
