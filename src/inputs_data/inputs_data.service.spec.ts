import { Test, TestingModule } from '@nestjs/testing';
import { InputsDataService } from './inputs_data.service';

describe('InputsDataService', () => {
  let service: InputsDataService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InputsDataService],
    }).compile();

    service = module.get<InputsDataService>(InputsDataService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
