import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from "@prisma/adapter-pg";
//import { PrismaClient } from '@prisma/client/extension';
import { PrismaClient } from '../src/generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy, OnModuleInit {
  constructor(){
      const adapter = new PrismaPg({
      connectionString: "postgresql://postgres:postgres@localhost:5432/gastronome" as string,
    });
    super({ adapter });
  }  
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
