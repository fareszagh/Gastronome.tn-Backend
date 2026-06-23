import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class OrderItemService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.OrderItemCreateInput) {
    return this.prisma.orderItem.create({ data });
  }

  async findAll() {
    return this.prisma.orderItem.findMany();
  }

  async findOne(id: string) {
    return this.prisma.orderItem.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.OrderItemUpdateInput) {
    return this.prisma.orderItem.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.orderItem.delete({ where: { id } });
  }
}
