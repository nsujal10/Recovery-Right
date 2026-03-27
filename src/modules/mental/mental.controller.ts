import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { MentalService } from './mental.service';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { GetUser } from '../../common/decorators/user.decorator';
import { CreateMentalLogDto } from './dto/mental.dto';

@ApiTags('mental')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('mental')
export class MentalController {
  constructor(private readonly mentalService: MentalService) {}

  @Post()
  @ApiOperation({ summary: 'Create a mental health log' })
  create(@GetUser('id') userId: string, @Body() dto: CreateMentalLogDto) {
    return this.mentalService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all mental health logs' })
  getAll(@GetUser('id') userId: string) {
    return this.mentalService.getAll(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get details of a specific mental health log' })
  getOne(@GetUser('id') userId: string, @Param('id') id: string) {
    return this.mentalService.getOne(userId, id);
  }
}
