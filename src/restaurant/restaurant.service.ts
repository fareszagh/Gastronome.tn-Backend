import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class RestaurantService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.RestaurantCreateInput) {
    return this.prisma.restaurant.create({ data });
  }

  async findAll() {
    return this.prisma.restaurant.findMany();
  }

  async countRestaurantUsers() {
    const count = await this.prisma.user.count({ where: { role: 'RESTAURANT' } });
    return { count };
  }

  async findRestaurantUsers() {
    return this.prisma.user.findMany({
      where: { role: 'RESTAURANT' },
      include: { restaurant: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.restaurant.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.RestaurantUpdateInput) {
    return this.prisma.restaurant.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.restaurant.delete({ where: { id } });
  }
}
