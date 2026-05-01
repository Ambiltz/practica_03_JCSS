import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { AuthGuard } from "src/auth/auth.guard";
import { DatosService } from "./datos.service";
import { UpdateDatoDto } from "./dto/dto/update-dato.dto";
import { CreateDatoDto } from "./dto/dto/create-dato.dto";


@Controller('datos')
@UseGuards(AuthGuard)  // Protege TODAS las rutas con el token JWT
export class DatosController {
  constructor(private readonly datosService: DatosService) {}

  // POST /datos - Crear un registro (requiere token)
  @Post()
  create(@Body() createDatoDto: CreateDatoDto) {
    return this.datosService.create(createDatoDto);
  }

  // GET /datos - Obtener todos (requiere token)
  @Get()
  findAll() {
    return this.datosService.findAll();
  }

  // GET /datos/:id - Obtener uno (requiere token)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.datosService.findOne(+id);
  }

  // PATCH /datos/:id - Actualizar (requiere token)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDatoDto: UpdateDatoDto) {
    return this.datosService.update(+id, updateDatoDto);
  }

  // DELETE /datos/:id - Eliminar (requiere token)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.datosService.remove(+id);
  }
}