import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InputsDataController } from './inputs_data.controller';
import { InputsDataService } from './inputs_data.service';
import { InputsData } from './entities/inputs_data.entity';

@Module({
  imports: [TypeOrmModule.forFeature([InputsData])],
  controllers: [InputsDataController],
  providers: [InputsDataService],
})
export class InputsDataModule {}
