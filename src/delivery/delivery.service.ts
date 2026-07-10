import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma, DeliveryStatus } from '../generated/prisma/client';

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
    return this.prisma.delivery.findUnique({ where: { id },include:{order:true} });
  }

  async findByOrderId(orderId: string) {
    return this.prisma.delivery.findUnique({ where: { orderId }, include: { order: true } });
  }

  async update(id: string, data: Prisma.DeliveryUpdateInput) {
    return this.prisma.delivery.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.delivery.delete({ where: { id } });
  }

  async initForOrder(orderId: string) {
    const scheduledDate = new Date();
    scheduledDate.setDate(scheduledDate.getDate() + 2);

    return this.prisma.delivery.upsert({
      where: { orderId },
      create: {
        orderId,
        scheduledDate,
        status: DeliveryStatus.PENDING,
      },
      update: {},
    });
  }
}
