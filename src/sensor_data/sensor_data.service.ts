import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SensorData } from './entities/sensor_data.entity';
import { CreateSensorDataDto } from './dto/create-sensor-data.dto';

@Injectable()
export class SensorDataService {
  constructor(
    @InjectRepository(SensorData)
    private sensorDataRepository: Repository<SensorData>,
  ) {}

  create(createSensorDataDto: CreateSensorDataDto): Promise<SensorData> {
    const sensorData = this.sensorDataRepository.create(createSensorDataDto);
    return this.sensorDataRepository.save(sensorData);
  }

  findAll(): Promise<SensorData[]> {
    return this.sensorDataRepository.find();
  }
}
