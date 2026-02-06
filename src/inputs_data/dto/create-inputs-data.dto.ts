import { IsString, IsNotEmpty, IsISO8601 } from 'class-validator';

export class CreateInputsDataDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsISO8601()
  startDate: string;

  @IsISO8601()
  endDate: string;
}
