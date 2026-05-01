import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Observable } from 'rxjs';
import { Request } from 'express';
@Injectable()
export class AuthGuard implements CanActivate {
  jwtService: any;
  async canActivate(
    context: ExecutionContext,
  ): Promise<boolean>{
    //Aquí vamos a manejar la lógica de verificar
    // Que se envie un token
    //1.- obtener la solicitud del cliente
    const request = context.switchToHttp().getRequest();
    //1.2 obtener el token
    const token = this.extractTokenFromHeader(request);
    //2.- Este token valido (este completo, que no esté caducado, etc)
    //2.1 verificar que contiene el token
    if(!token){
      throw new UnauthorizedException('Falta el Token requerido')
    }
    //2.1 verificar que sea valido
    try{
      //payload = carga util
      const payload = await this.jwtService.verifyAsync(token)
      //agregamos a la solicitud el usuario que verificamos
      request['user'] = payload;
    }catch{
      throw new UnauthorizedException('Token Expirado no válido')
    }
    return true;
  }
  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    //si existe la palabra brer 
    return type === 'Bearer' ? token : undefined;
  }
}
