import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class SensorData {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar' })
  sensorId: string;

  @Column({ type: 'varchar', nullable: true })
  stationName: string;

  @Column({ type: 'float', nullable: true })
  temperatureSensor: number;

  @Column({ type: 'float', nullable: true })
  phLevel: number;

  @Column({ type: 'float', nullable: true })
  dissolvedOxygen: number;

  @Column({ type: 'float', nullable: true })
  electricalConductivity: number;

  @Column({ type: 'float', nullable: true })
  turbidity: number;

  @CreateDateColumn()
  createdAt: Date;
}
