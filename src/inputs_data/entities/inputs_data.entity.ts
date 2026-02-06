import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class InputsData {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text' })
  description: string;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;
}
