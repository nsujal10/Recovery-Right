import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { CheckinsService } from './checkins.service';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { GetUser } from '../../common/decorators/user.decorator';
import { CreateCheckinDto } from './dto/checkin.dto';

@ApiTags('checkins')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('checkins')
export class CheckinsController {
  constructor(private readonly checkinsService: CheckinsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a daily check-in' })
  create(@GetUser('id') userId: string, @Body() dto: CreateCheckinDto) {
    return this.checkinsService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all user check-ins' })
  getAll(@GetUser('id') userId: string) {
    return this.checkinsService.getAll(userId);
  }

  @Get('today')
  @ApiOperation({ summary: 'Get today\'s check-in' })
  getToday(@GetUser('id') userId: string) {
    return this.checkinsService.getToday(userId);
  }

  @Get('streak')
  @ApiOperation({ summary: 'Get current check-in streak' })
  getStreak(@GetUser('id') userId: string) {
    return this.checkinsService.getStreak(userId);
  }
}
