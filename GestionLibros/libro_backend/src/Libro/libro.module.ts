import { Module } from "@nestjs/common";
import { LibroController } from "./libro.controller";
import { LibroService } from "./libro.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Libro } from "./entities/libro.entity";

@Module({
    imports: [TypeOrmModule.forFeature([Libro])],
    controllers: [LibroController],
    providers: [LibroService]
})
export class LibroModule {}
