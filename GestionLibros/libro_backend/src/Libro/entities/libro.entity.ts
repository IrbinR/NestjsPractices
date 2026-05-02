import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Libro {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    titulo: string;
    
    @Column()
    autor: string;

    @Column()
    paginas: number;

    @Column()
    editorial: string;
}
