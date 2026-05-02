import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { LibroService } from "./libro.service";

@Controller("/libro")
export class LibroController {

    constructor(private readonly libroService: LibroService) {}
    
    @Post()
    crearLibro(@Body() libro) {
        return this.libroService.createBook(libro);
    }

    @Get()
    listarLibros() {
        return this.libroService.getBook();
    }

    @Get(":id")
    buscarLibro(@Param("id") id: number) {
        return this.libroService.getBookByID(id);
    }

    @Put(":id")
    actualizarLibro(@Param("id") id: number, @Body() libro) {
        return this.libroService.updateBook(id, libro);
    }

    @Delete(":id")
    eliminarLibro(@Param("id") id: number) {
        return this.libroService.deleteBook(id);
    }
}
