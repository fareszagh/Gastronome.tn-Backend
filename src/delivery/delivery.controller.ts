import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DeliveryService } from './delivery.service';
import { Prisma } from '../generated/prisma/client';

@Controller('delivery')
export class DeliveryController {
  constructor(private readonly deliveryService: DeliveryService) {}

  @Post()
  create(@Body() createDeliveryDto: Prisma.DeliveryCreateInput) {
    return this.deliveryService.create(createDeliveryDto);
  }

  @Post('init/:orderId')
  initForOrder(@Param('orderId') orderId: string) {
    return this.deliveryService.initForOrder(orderId);
  }

  @Get()
  findAll() {
    return this.deliveryService.findAll();
  }

  @Get('by-order/:orderId')
  findByOrderId(@Param('orderId') orderId: string) {
    return this.deliveryService.findByOrderId(orderId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.deliveryService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDeliveryDto: Prisma.DeliveryUpdateInput) {
    return this.deliveryService.update(id, updateDeliveryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deliveryService.remove(id);
  }
}
