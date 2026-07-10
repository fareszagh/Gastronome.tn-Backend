import { Module } from '@nestjs/common';
import { UsersModule } from 'src/users/users.module';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { AuthService } from './auth.service';

@Module({
  imports : [
    UsersModule,JwtModule.register({
      global:true,
      secret:jwtConstants.secret,
      signOptions:{expiresIn:'60000s'},
    })
  ],
  providers: [AuthService],
  controllers:[AuthController],
  exports: [AuthService],
})

export class AuthModule {}
