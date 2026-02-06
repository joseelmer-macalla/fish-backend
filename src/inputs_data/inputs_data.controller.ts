import { Controller, Get, Post, Body } from '@nestjs/common';
import { InputsDataService } from './inputs_data.service';
import { CreateInputsDataDto } from './dto/create-inputs-data.dto';

@Controller('inputs-data')
export class InputsDataController {
  constructor(private readonly inputsDataService: InputsDataService) {}

  @Post()
  create(@Body() createInputsDataDto: CreateInputsDataDto) {
    return this.inputsDataService.create(createInputsDataDto);
  }

  @Get()
  findAll() {
    return this.inputsDataService.findAll();
  }
}
