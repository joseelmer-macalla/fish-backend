import { Controller, Get, Post, Body } from '@nestjs/common';
import { SensorDataService } from './sensor_data.service';
import { CreateSensorDataDto } from './dto/create-sensor-data.dto';

@Controller('sensor-data')
export class SensorDataController {
  constructor(private readonly sensorDataService: SensorDataService) {}

  @Post()
  create(@Body() createSensorDataDto: CreateSensorDataDto) {
    return this.sensorDataService.create(createSensorDataDto);
  }

  @Get()
  findAll() {
    return this.sensorDataService.findAll();
  }
}
