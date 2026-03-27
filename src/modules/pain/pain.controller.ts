import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PainService } from './pain.service';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { GetUser } from '../../common/decorators/user.decorator';
import { CreatePainLogDto } from './dto/pain.dto';

@ApiTags('pain')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('pain')
export class PainController {
  constructor(private readonly painService: PainService) {}

  @Post()
  @ApiOperation({ summary: 'Create a pain log' })
  create(@GetUser('id') userId: string, @Body() dto: CreatePainLogDto) {
    return this.painService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all pain logs' })
  getAll(@GetUser('id') userId: string) {
    return this.painService.getAll(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get details of a specific pain log' })
  getOne(@GetUser('id') userId: string, @Param('id') id: string) {
    return this.painService.getOne(userId, id);
  }
}
