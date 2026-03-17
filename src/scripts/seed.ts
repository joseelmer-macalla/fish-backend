import { DataSource } from 'typeorm';
import { SensorData } from '../sensor_data/entities/sensor_data.entity';
import { InputsData } from '../inputs_data/entities/inputs_data.entity';
import { faker } from '@faker-js/faker';
import * as _ from 'lodash';
import * as dotenv from 'dotenv';
import { join } from 'path';

dotenv.config({ path: join(__dirname, '../../.env') });

const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USER || 'fish_admin',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'fish_monitoring',
  entities: [SensorData, InputsData],
  synchronize: false,
});

async function bootstrap() {
  try {
    await AppDataSource.initialize();
    console.log('Data Source has been initialized!');

    const sensorDataRepository = AppDataSource.getRepository(SensorData);
    const inputsDataRepository = AppDataSource.getRepository(InputsData);

    // --- Seeding Sensor Data ---
    console.log('Seeding Sensor Data...');
    const sensorDataCount = 50;
    const stationNames = [
      'Pond Alpha',
      'Pond Beta',
      'Pond Gamma',
      'Station North',
      'Station South',
    ];
    const sensorDataEntities = _.times(sensorDataCount, () => {
      const entry = new SensorData();
      entry.sensorId = faker.string.uuid();
      entry.stationName = faker.helpers.arrayElement(stationNames);
      entry.temperatureSensor = faker.number.float({
        min: 20,
        max: 30,
        fractionDigits: 2,
      });
      entry.phLevel = faker.number.float({ min: 6, max: 8, fractionDigits: 2 });
      entry.dissolvedOxygen = faker.number.float({
        min: 5,
        max: 9,
        fractionDigits: 2,
      });
      entry.electricalConductivity = faker.number.float({
        min: 500,
        max: 1500,
        fractionDigits: 2,
      });
      entry.turbidity = faker.number.float({
        min: 1,
        max: 10,
        fractionDigits: 2,
      });
      // Generate dates in the past 30 days
      entry.createdAt = faker.date.recent({ days: 30 });
      return entry;
    });

    await sensorDataRepository.save(sensorDataEntities);
    console.log(`Seeded ${sensorDataCount} Sensor Data entries.`);

    // --- Seeding Inputs Data ---
    console.log('Seeding Inputs Data...');
    const inputsDataCount = 10;
    const inputsDataEntities = _.times(inputsDataCount, () => {
      const entry = new InputsData();
      entry.name = faker.commerce.productName();
      entry.description = faker.lorem.paragraph();
      entry.startDate = faker.date.recent({ days: 60 });
      entry.endDate = faker.date.future({ years: 1, refDate: entry.startDate });
      return entry;
    });

    await inputsDataRepository.save(inputsDataEntities);
    console.log(`Seeded ${inputsDataCount} Inputs Data entries.`);

    await AppDataSource.destroy();
    console.log('Seeding complete. Connection closed.');
  } catch (err) {
    console.error('Error during seeding:', err);
    process.exit(1);
  }
}

bootstrap();
