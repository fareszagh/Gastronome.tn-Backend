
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
      role: 'RESTAURANT', // default role
    },
    });
  }

  findById(id: string) {
  return this.prisma.user.findUnique({
    where: { id },
  });
}
  

  //async findOne(username: string): Promise<User | undefined> {return this.prisma.user.find(user => user.username === username);}
}
