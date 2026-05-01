import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { AuthGuard } from './auth.guard';
import { request } from 'http';
import { ApiBadRequestResponse, ApiBearerAuth, ApiBody, ApiConflictResponse, ApiCreatedResponse, ApiNotFoundResponse, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { User } from './entities/user.entity.dto'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  @ApiBody({type:CreateUserDto})
  @ApiCreatedResponse({type:User, description:"Cuando el rergistro es exitoso"})
  @ApiBadRequestResponse({description:"Cuando falta enviar un campo / email no valido / clave con menos de 8 caracteres"})
  @ApiConflictResponse({description:"Cuando el email ya existe en la base de datos"})
  @Post('/register')
  create(@Body() createUserDto: CreateUserDto) {
    return this.authService.create(createUserDto);
  }
  //Ruta no protegida - todos los clientes o usuario pueden hacer login
  @ApiBody({type:LoginUserDto})
  @ApiCreatedResponse({
    description: "Acceso correcto",
    schema: {
      example: {
        token: "token generado con jwt"
      }
    }
  })
  @ApiNotFoundResponse({description:"Cuando el email no existe en la base de datos"})
  @ApiUnauthorizedResponse({description:"Cuando la contraseña es incorrecta"})
  @Post('/login')
  login(@Body() LoginUserDto:LoginUserDto){
    return this.authService.login(LoginUserDto)
  }
  //Ruta o End Point  protegido que requiere un token
  //Para ver el perfil de un usuario,  se requoere un token
  @UseGuards(AuthGuard)
  
  @Get('/profile')
  profile(@Request() req){
    return "Estas viendo perfil protejido por un token válido del usuario: "+req.user
  }
  @ApiBearerAuth()

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id);
  }
}

