import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

interface JwtPayload {
  username: string;
  sub: number;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();

    // Asegurar que request es del tipo correcto
    if (!request || !request.headers) return false;

    // Definir el tipo de la cabecera de autorización
    const authHeader: string | undefined = request.headers.authorization;
    if (!authHeader) return false;

    // Validar y extraer el token correctamente
    const tokenParts = authHeader.split(' ');
    if (tokenParts.length !== 2 || tokenParts[0] !== 'Bearer') return false;

    const token: string = tokenParts[1];

    try {
      // Verificar y tipar el payload decodificado
      const decoded = this.jwtService.verify<JwtPayload>(token);

      // Asignar el usuario al request con el tipo correcto
      request.user = decoded;
      return true;
    } catch {
      return false;
    }
  }
}
