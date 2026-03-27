import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JournalsService } from './journals.service';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { GetUser } from '../../common/decorators/user.decorator';
import { CreateJournalDto } from './dto/journal.dto';

@ApiTags('journals')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('journals')
export class JournalsController {
  constructor(private readonly journalsService: JournalsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new journal entry' })
  create(@GetUser('id') userId: string, @Body() dto: CreateJournalDto) {
    return this.journalsService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all user journal entries' })
  getAll(@GetUser('id') userId: string) {
    return this.journalsService.getAll(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get details of a specific journal entry' })
  getOne(@GetUser('id') userId: string, @Param('id') id: string) {
    return this.journalsService.getOne(userId, id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a journal entry' })
  delete(@GetUser('id') userId: string, @Param('id') id: string) {
    return this.journalsService.delete(userId, id);
  }
}
