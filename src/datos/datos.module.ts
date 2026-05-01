import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Dato } from "./dto/entities/dato.entity";
import { DatosController } from "./datos.controller";
import { DatosService } from "./datos.service";

@Module({
  imports: [TypeOrmModule.forFeature([Dato])],  // Registra la entidad
  controllers: [DatosController],
  providers: [DatosService],
  exports: [DatosService],
})
export class DatosModule {}