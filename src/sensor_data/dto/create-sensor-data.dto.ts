import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateSensorDataDto {
  @IsNotEmpty()
  @IsString()
  sensorId: string;

  @IsOptional()
  @IsString()
  stationName?: string;

  @IsOptional()
  @IsNumber()
  temperatureSensor?: number;

  @IsOptional()
  @IsNumber()
  phLevel?: number;

  @IsOptional()
  @IsNumber()
  dissolvedOxygen?: number;

  @IsOptional()
  @IsNumber()
  electricalConductivity?: number;

  @IsOptional()
  @IsNumber()
  turbidity?: number;
}
