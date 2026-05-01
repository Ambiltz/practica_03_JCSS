import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MinLength, minLength } from "class-validator";

export class CreateUserDto{
    @IsString()
    @ApiProperty()
    name!: string;
    @ApiProperty()
    @IsString()
    @IsEmail()
    email!: string;
    @ApiProperty()
    @IsString()
    @MinLength(8)
    password!: string;

}