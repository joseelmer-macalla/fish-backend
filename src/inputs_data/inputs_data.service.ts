import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InputsData } from './entities/inputs_data.entity';
import { CreateInputsDataDto } from './dto/create-inputs-data.dto';

@Injectable()
export class InputsDataService {
  constructor(
    @InjectRepository(InputsData)
    private inputsDataRepository: Repository<InputsData>,
  ) {}

  create(createInputsDataDto: CreateInputsDataDto): Promise<InputsData> {
    const inputsData = this.inputsDataRepository.create(createInputsDataDto);
    return this.inputsDataRepository.save(inputsData);
  }

  findAll(): Promise<InputsData[]> {
    return this.inputsDataRepository.find();
  }
}
