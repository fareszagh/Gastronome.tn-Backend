import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DeliveryAgentService } from './delivery-agent.service';
import { Prisma } from '../generated/prisma/client';

@Controller('delivery-agent')
export class DeliveryAgentController {
  constructor(private readonly deliveryAgentService: DeliveryAgentService) {}

  @Post()
  create(@Body() createDeliveryAgentDto: Prisma.DeliveryAgentCreateInput) {
    return this.deliveryAgentService.create(createDeliveryAgentDto);
  }

  @Get()
  findAll() {
    return this.deliveryAgentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.deliveryAgentService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDeliveryAgentDto: Prisma.DeliveryAgentUpdateInput) {
    return this.deliveryAgentService.update(id, updateDeliveryAgentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deliveryAgentService.remove(id);
  }
}
