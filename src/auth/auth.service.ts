import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity.dto';
import { Repository } from 'typeorm';
import { NotFoundError } from 'rxjs';
import * as bcrypt from 'bcrypt';
import { LoginUserDto } from './dto/login-user.dto';
import { error } from 'console';
import { JwtService } from '@nestjs/jwt';
import { emit } from 'process';
@Injectable()
export class AuthService {
  //Para usar la base de datos
  
    constructor(@InjectRepository(User) 
    private userRepository:Repository<User>, 
    private jwtService: JwtService){      
    }
  async create(createUserDto: CreateUserDto) {
    //Desestructurar
    const numRound =10;
    const{email, password} = createUserDto;
    //1.- Vrificamos que no existe un usuario con el mismo correo
    const emailExist = await this.userRepository.findOneBy({email})
    if(emailExist){
      const error = {
           "statusCode": 409,
           "error": "Conflicto",
           "message": ["El email ya existe"]
      }  
      // Si se cumple la condicion el usuario existe en la base de datos
        throw new ConflictException(error)
    }
    //2. Encriptamos el password
    const hashPassword = await bcrypt.hash(password, numRound);
    createUserDto.password=hashPassword; 
    //3.- Y guardamos en la base de datos
      return this.userRepository.save(createUserDto);
    return 'This action adds a new auth Data Base';
  }
  async login(LoginUserDto:LoginUserDto){
      const {email, password} = LoginUserDto;
      //1.-Verificar que el email existe
      const emailExist = await this.userRepository.findOneBy({email});
      if(!emailExist){
        const error = {
            "statusCode": 404,
           "error": "Not Found",
           "message": ["El usuario no existe"]
        }
         throw new NotFoundException(error)
      }

      //2.- Comparar las contraseas que sean iguales
      const matchPassword = await bcrypt.compare(password, emailExist.password);
      if(!matchPassword){
         const error = {
            "statusCode": 401,
           "error": "Unautorized",
           "message": ["Contraseña Incorrecta"]
        } 
        throw new UnauthorizedException(error)
      }
      //3.- Regresar el token JWT(JSON Web Token)
      //Token es la credencial
      //Datos simplificados
      //Sub  sujeto
      const payloud={
          sub:emailExist.id,
          name: emailExist.name,
          email: emailExist.email
      }
      const token= await this.jwtService.signAsync(payloud)
      return (token)
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
