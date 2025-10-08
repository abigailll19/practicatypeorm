import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { Resena } from "./Resena.js";
import { MedioTransporte } from "./MedioTransporte.js";

@Entity("servicios")
export class Servicio {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: "varchar", length: 200 })
  descripcion: string;

  @Column({ type: "varchar", length: 100 })
  tipo_servicio: string;

  @Column({ type: "varchar", length: 100 })
  horario: string;

  @Column({
    type: "decimal",
    precision: 10,
    scale: 2,
  })
  precio: number;

  // Relaciones
  @OneToMany(
    () => Resena,
    (resena) => resena.servicio
  )
  resenas: Resena[];

  @ManyToOne(() => MedioTransporte)
  @JoinColumn({ name: "id_transporte" })
  medioTransporte: MedioTransporte;
}
