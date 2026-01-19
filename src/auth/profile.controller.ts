import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { Request as ExpressRequest } from 'express';
import { AuthGuard } from './guard/auth.guard';

interface AuthenticatedRequest extends ExpressRequest {
  user: { username: string; sub: number };
}

@Controller('profile') // Asegurar que el controlador maneje '/profile'
export class ProfileController {
  @UseGuards(AuthGuard)
  @Get()
  getProfile(@Request() req: AuthenticatedRequest) {
    return req.user;
  }
}
