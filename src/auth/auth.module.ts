import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import { ProfileController } from './profile.controller';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: 'mysecretkey', // Reemplazar por variable de entorno en producción
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [AuthService, UsersService],
  controllers: [AuthController, ProfileController],
})
export class AuthModule {}
