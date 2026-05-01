import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateDatoDto {
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @IsString()
  @IsNotEmpty()
  fecha!: string;

  @IsString()
  @IsNotEmpty()
  grupo!: string;

  @IsString()
  @IsNotEmpty()
  aciertos!: string;

  @IsString()
  @IsNotEmpty()
  calificacion!: string;
}