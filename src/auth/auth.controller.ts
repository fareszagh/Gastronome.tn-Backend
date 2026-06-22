import { Body, Controller, Get, Request, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';
import type { RegisterDto } from './register.dto';


@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }


    @Post('login')
    signIn(@Body() signInDto: Record<string, any>) {
        return this.authService.signIn(
            signInDto.email,
            signInDto.password
        );
    }
    //@UseGuards(AuthGuard)    @Get('profile')    getProfile(@Request() req){return req.user;}

    @UseGuards(AuthGuard)
@Get('me')
me(@Request() req) {
  return this.authService.me(req.user.userId);
}

    @Post('register')
    register(@Body() registerDto: RegisterDto) {
        return this.authService.register(registerDto);

    }

    @UseGuards(AuthGuard)
    @Post('logout')
    logout() {
        return this.authService.logout();
    }
}