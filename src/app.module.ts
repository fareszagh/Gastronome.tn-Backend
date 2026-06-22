import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PrismaModule } from 'prisma/prisma.module';
import { ProductModule } from './product/product.module';

@Module({
  imports: [AuthModule, UsersModule,PrismaModule, ProductModule],
})
export class AppModule {}