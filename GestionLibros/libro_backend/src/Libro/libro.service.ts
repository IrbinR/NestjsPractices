import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Libro } from "./entities/libro.entity";

@Injectable()
export class LibroService{
    constructor(@InjectRepository(Libro) private readonly libroRepository: Repository<Libro>) {}

    createBook(book) {
        const createdBook = this.libroRepository.create(book);
        return this.libroRepository.save(createdBook);
    }

    getBook() {
        return this.libroRepository.find();
    }

    getBookByID(id: number) {
        return this.libroRepository.findOneBy({id});
    }

    updateBook(id: number, book) {
        return this.libroRepository.update(id, book);
    }

    deleteBook(id: number) {
        return this.libroRepository.delete(id);
    }




}
