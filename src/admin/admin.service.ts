import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getStats() {
    const since24h = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const [pendingOrders, activeUsers, newOrders] = await Promise.all([
      this.prisma.order.count({ where: { status: 'PENDING' } }),
      this.prisma.user.count({ where: { role: 'RESTAURANT' } }),
      this.prisma.order.count({ where: { orderDate: { gte: since24h } } }),
    ]);
    return { pendingOrders, activeUsers, newOrders };
  }

  async getRecentOrders() {
    const orders = await this.prisma.order.findMany({
      orderBy: { orderDate: 'desc' },
      take: 10,
      include: {
        restaurant: { select: { businessName: true } },
        invoice: { select: { invoiceNumber: true } },
      },
    });
    return this.mapOrders(orders);
  }

  async getPendingOrders() {
    const orders = await this.prisma.order.findMany({
      where: { status: 'PENDING' },
      orderBy: { orderDate: 'asc' },
      include: {
        restaurant: { select: { businessName: true } },
        invoice: { select: { invoiceNumber: true } },
      },
    });
    return this.mapOrders(orders);
  }

  private mapOrders(orders: any[]) {
    return orders.map((o) => ({
      id: o.id,
      invoiceNumber: o.invoice?.invoiceNumber ?? '',
      totalAmount: o.totalAmount.toString(),
      status: o.status,
      orderDate: o.orderDate,
      restaurant: o.restaurant ? { businessName: o.restaurant.businessName } : null,
    }));
  }

  confirmOrder(orderId: string) {
    return this.prisma.order.update({
      where: { id: orderId },
      data: { status: 'CONFIRMED' },
    });
  }

  refuseOrder(orderId: string) {
    return this.prisma.order.update({
      where: { id: orderId },
      data: { status: 'CANCELLED' },
    });
  }
}
