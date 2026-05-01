import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('datos')  // Nombre de la tabla en MySQL
export class Dato {
  @PrimaryGeneratedColumn()
    id!: number;

  @Column({ type: 'text' })
  nombre!: string;

  @Column({ type: 'text' })
  fecha!: string;

  @Column({ type: 'text' })
  grupo!: string;

  @Column({ type: 'text' })
  aciertos!: string;

  @Column({ type: 'text' })
  calificacion!: string;
}