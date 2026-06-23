import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class CartItemService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.CartItemCreateInput) {
    return this.prisma.cartItem.create({ data });
  }

  async findAll() {
    return this.prisma.cartItem.findMany();
  }

  async findOne(id: string) {
    return this.prisma.cartItem.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.CartItemUpdateInput) {
    return this.prisma.cartItem.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.cartItem.delete({ where: { id } });
  }
}
