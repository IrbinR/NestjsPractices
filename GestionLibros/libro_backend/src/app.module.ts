import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LibroModule } from './Libro/libro.module';
import { Libro } from './Libro/entities/libro.entity';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [LibroModule,
      ConfigModule.forRoot({isGlobal: true}),
      TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      entities: [Libro],
      synchronize: false,
      ssl: {
          rejectUnauthorized: false
      }
    })],
})
export class AppModule {}
