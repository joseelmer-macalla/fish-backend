import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SensorDataModule } from './sensor_data/sensor_data.module';
import { InputsDataModule } from './inputs_data/inputs_data.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USER || 'fish_admin',
      password: process.env.DB_PASSWORD || 'password',
      database: process.env.DB_NAME || 'fish_monitoring',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    SensorDataModule,
    InputsDataModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
