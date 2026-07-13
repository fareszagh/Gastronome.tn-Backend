import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Prisma } from '../generated/prisma/client';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.OrderCreateInput) {
    return this.prisma.order.create({ data });
  }

  async findAll() {
    return this.prisma.order.findMany({
      include: { restaurant: true },
      orderBy: { orderDate: 'desc' },
    });
  }

  async findByRestaurantId(restaurantId: string) {
    return this.prisma.order.findMany({
      where: { restaurantId },
      include: {
        items: { include: { product: true } },
        invoice: true,
        delivery: true,
      },
      orderBy: { orderDate: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.order.findUnique({ where: { id } });
  }

  async update(id: string, data: Prisma.OrderUpdateInput) {
    return this.prisma.order.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.order.delete({ where: { id } });
  }

  async checkout(restaurantId: string, paymentMethod: string, paymentDetails?: Record<string, string>) {
    const VALID_METHODS = ['CASH', 'CARD', 'BANK_TRANSFER'];
    if (!VALID_METHODS.includes(paymentMethod)) {
      throw new BadRequestException('Invalid payment method');
    }

    const cart = await this.prisma.cart.findUnique({
      where: { restaurantId },
      include: { items: { include: { product: true } } },
    });

    if (!cart || cart.items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    const totalAmount = cart.items.reduce(
      (sum: number, item: any) => sum + Number(item.product.price) * item.quantity,
      0,
    );

    const order = await this.prisma.order.create({
      data: {
        totalAmount,
        status: 'PENDING',
        restaurant: { connect: { id: restaurantId } },
        items: {
          create: cart.items.map((item: any) => ({
            quantity: item.quantity,
            unitPrice: Number(item.product.price),
            subtotal: Number(item.product.price) * item.quantity,
            product: { connect: { id: item.productId } },
          })),
        },
      },
      include: { items: { include: { product: true } } },
    });

    const invoiceNumber = `INV-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
    const invoice = await this.prisma.invoice.create({
      data: {
        invoiceNumber,
        issueDate: new Date(),
        amount: totalAmount,
        order: { connect: { id: order.id } },
      },
    });

    const payment = await this.prisma.payment.create({
      data: {
        amount: totalAmount,
        method: paymentMethod as any,
        status: 'PENDING',
        details: paymentDetails ? JSON.stringify(paymentDetails) : null,
        order: { connect: { id: order.id } },
      },
    });

    await this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });

    return { order, invoice, payment };
  }
}
