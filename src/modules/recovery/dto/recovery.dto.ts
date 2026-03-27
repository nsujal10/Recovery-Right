import { IsString, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTaskProgressDto {
  @ApiProperty()
  @IsString()
  taskId: string;

  @ApiProperty()
  @IsBoolean()
  completed: boolean;
}
