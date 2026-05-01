import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateDatoDto } from "./dto/dto/create-dato.dto";
import { Dato } from "./dto/entities/dato.entity";
import { UpdateDatoDto } from "./dto/dto/update-dato.dto";

@Injectable()
export class DatosService {
  constructor(
    @InjectRepository(Dato)
    private datoRepository: Repository<Dato>,
  ) {}

  // CREATE - Crear un nuevo registro
  async create(createDatoDto: CreateDatoDto) {
    const nuevoDato = this.datoRepository.create(createDatoDto);
    return this.datoRepository.save(nuevoDato);
  }

  // READ ALL - Obtener todos los registros
  async findAll() {
    return this.datoRepository.find();
  }

  // READ ONE - Obtener un registro por ID
  async findOne(id: number) {
    const dato = await this.datoRepository.findOne({ 
      where: { id } 
    });
    
    if (!dato) {
      throw new NotFoundException(`Registro con ID ${id} no encontrado`);
    }
    
    return dato;
  }

  // UPDATE - Actualizar un registro
  async update(id: number, updateDatoDto: UpdateDatoDto) {
    const dato = await this.findOne(id); // Verifica que existe
    await this.datoRepository.update(id, updateDatoDto);
    return this.findOne(id); // Retorna el registro actualizado
  }

  // DELETE - Eliminar un registro
  async remove(id: number) {
    const dato = await this.findOne(id); // Verifica que existe
    await this.datoRepository.delete(id);
    return { message: `Registro con ID ${id} eliminado correctamente` };
  }
}