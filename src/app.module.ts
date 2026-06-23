import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PrismaModule } from 'prisma/prisma.module';
import { ProductModule } from './product/product.module';
import { RestaurantModule } from './restaurant/restaurant.module';
import { CategoryModule } from './category/category.module';
import { CartModule } from './cart/cart.module';
import { CartItemModule } from './cart-item/cart-item.module';
import { OrderModule } from './order/order.module';
import { OrderItemModule } from './order-item/order-item.module';
import { PaymentModule } from './payment/payment.module';
import { DeliveryModule } from './delivery/delivery.module';
import { DeliveryAgentModule } from './delivery-agent/delivery-agent.module';
import { InvoiceModule } from './invoice/invoice.module';

@Module({
  imports: [AuthModule, UsersModule,PrismaModule, ProductModule, RestaurantModule, CategoryModule, CartModule, CartItemModule, OrderModule, OrderItemModule, PaymentModule, DeliveryModule, DeliveryAgentModule, InvoiceModule],
})
export class AppModule {}