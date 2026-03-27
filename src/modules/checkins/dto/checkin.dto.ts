import { IsInt, IsOptional, IsNumber, Min, Max, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCheckinDto {
  @ApiProperty({ minimum: 1, maximum: 10, required: false })
  @IsInt()
  @Min(1)
  @Max(10)
  @IsOptional()
  mood?: number;

  @ApiProperty({ minimum: 1, maximum: 10, required: false })
  @IsInt()
  @Min(1)
  @Max(10)
  @IsOptional()
  energy?: number;

  @ApiProperty({ required: false })
  @IsNumber()
  @IsOptional()
  sleep?: number;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}
