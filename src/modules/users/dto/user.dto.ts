import { IsString, IsOptional, IsUrl, IsBoolean, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateProfileDto {
  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  fullName?: string;

  @ApiProperty({ required: false })
  @IsUrl()
  @IsOptional()
  avatarUrl?: string;
}

export class UpdateSettingsDto {
  @ApiProperty({ required: false })
  @IsBoolean()
  @IsOptional()
  notificationsEnabled?: boolean;

  @ApiProperty({ required: false, enum: ['light', 'dark'] })
  @IsEnum(['light', 'dark'])
  @IsOptional()
  theme?: string;

  @ApiProperty({ required: false })
  @IsString()
  @IsOptional()
  language?: string;
}
