import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from "../users/users.service"
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './register.dto';
@Injectable()
export class AuthService {

    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService) { }



    async me(userId: string) {
        const user = await this.usersService.findById(userId);

        if (!user) {
            throw new UnauthorizedException();
        }

        const { password, ...safeUser } = user;

        return safeUser;
    }

    async updateProfile(
        userId: string,
        dto: {
            firstName?: string;
            lastName?: string;
            phone?: string;
            businessName?: string;
            address?: string;
            taxNumber?: string;
        },
    ) {
        const updated = await this.usersService.updateProfile(userId, dto);
        if (!updated) throw new UnauthorizedException();
        const { password, ...safeUser } = updated;
        return safeUser;
    }

    
  async logout() {
  return { message: 'Logged out successfully' };
}

    async signIn(
        email: string,
        password: string,
    ): Promise<{ access_token: string }> {

        const user = await this.usersService.findByEmail(
            email,
        );

        if (!user) {
            throw new UnauthorizedException();
        }

        const isPasswordValid =
            await bcrypt.compare(
                password,
                user.password,
            );

        if (!isPasswordValid) {
            throw new UnauthorizedException();
        }

        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };

        return {
            access_token:
                await this.jwtService.signAsync(payload),
        };
    }

    async register(registerDto: RegisterDto) {
        const existingUser =
            await this.usersService.findByEmail(
                registerDto.email,
            );

        if (existingUser) {
            throw new ConflictException(
                'Email already exists',
            );
        }

        const hashedPassword =
            await bcrypt.hash(registerDto.password, 10);

        const user = await this.usersService.create({
            firstName: registerDto.firstName,
            lastName: registerDto.lastName,
            email: registerDto.email,
            password: hashedPassword,
        });

        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };

        const { password, ...safeUser } = user;

        return {
            user: safeUser,
            access_token: await this.jwtService.signAsync(payload),
        };
    }

}
