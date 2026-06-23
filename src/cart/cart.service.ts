import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.CartCreateInput) {
    return this.prisma.cart.create({ data });
  }

  async findAll() {
    return this.prisma.cart.findMany();
  }

  async findOne(id: string) {
    return this.prisma.cart.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.CartUpdateInput) {
    return this.prisma.cart.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.cart.delete({ where: { id } });
  }
}
