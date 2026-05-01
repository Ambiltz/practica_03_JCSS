import { JwtModule } from "@nestjs/jwt";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthController } from './auth.controller';
import { AuthService } from "./auth.service";
import { User } from "./entities/user.entity.dto";
import { Module } from "@nestjs/common";

@Module({
  imports: [
     JwtModule.register({
      global: true,
      secret: 'Mi frase secreta para generar el token',
      signOptions: { expiresIn: '1800s' },
    }),
    TypeOrmModule.forFeature([User])
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
