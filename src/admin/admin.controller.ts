import {
  Controller,
  Get,
  Patch,
  Param,
  UseGuards,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { AuthGuard } from '../auth/auth.guard';

@Injectable()
class AdminGuard implements CanActivate {
  canActivate(ctx: ExecutionContext): boolean {
    const req = ctx.switchToHttp().getRequest<{ user?: { role?: string } }>();
    if (req.user?.role !== 'ADMIN') throw new ForbiddenException();
    return true;
  }
}

@UseGuards(AuthGuard, AdminGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('stats')
  getStats() {
    return this.adminService.getStats();
  }

  @Get('orders/recent')
  getRecentOrders() {
    return this.adminService.getRecentOrders();
  }

  @Get('orders/pending')
  getPendingOrders() {
    return this.adminService.getPendingOrders();
  }

  @Patch('orders/:id/confirm')
  confirmOrder(@Param('id') id: string) {
    return this.adminService.confirmOrder(id);
  }

  @Patch('orders/:id/refuse')
  refuseOrder(@Param('id') id: string) {
    return this.adminService.refuseOrder(id);
  }
}
