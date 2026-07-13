
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';


// This should be a real class/interface representing a user entity
export type User = any;

@Injectable()
export class UsersService {
  
  constructor(private prisma: PrismaService) {}

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  create(data: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) {
    return this.prisma.user.create({
      data: {
        ...data,
        role: 'RESTAURANT',
        restaurant: {
          create: {
            businessName: `${data.firstName} ${data.lastName}`,
            address: '',
            cart: {
              create: { total: 0 },
            },
          },
        },
      },
      include: { restaurant: { include: { cart: true } } },
    });
  }

  findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        restaurant: {
          include: { cart: true },
        },
      },
    });
  }

  async updateProfile(
    userId: string,
    data: {
      firstName?: string;
      lastName?: string;
      phone?: string;
      businessName?: string;
      address?: string;
      taxNumber?: string;
    },
  ) {
    const { firstName, lastName, phone, businessName, address, taxNumber } = data;

    await this.prisma.user.update({
      where: { id: userId },
      data: { firstName, lastName, phone },
    });

    const hasRestaurantFields =
      businessName !== undefined || address !== undefined || taxNumber !== undefined;

    if (hasRestaurantFields) {
      await this.prisma.restaurant.update({
        where: { userId },
        data: { businessName, address, taxNumber },
      });
    }

    return this.findById(userId);
  }
  

  //async findOne(username: string): Promise<User | undefined> {return this.prisma.user.find(user => user.username === username);}
}
