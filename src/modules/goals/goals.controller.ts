import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { GoalsService } from './goals.service';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { GetUser } from '../../common/decorators/user.decorator';
import { CreateGoalDto, UpdateGoalDto, CreateMilestoneDto, UpdateMilestoneDto } from './dto/goal.dto';

@ApiTags('goals')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('goals')
export class GoalsController {
  constructor(private readonly goalsService: GoalsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new goal' })
  create(@GetUser('id') userId: string, @Body() dto: CreateGoalDto) {
    return this.goalsService.create(userId, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List all user goals' })
  getAll(@GetUser('id') userId: string) {
    return this.goalsService.getAll(userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a specific goal' })
  update(@GetUser('id') userId: string, @Param('id') id: string, @Body() dto: UpdateGoalDto) {
    return this.goalsService.update(userId, id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a goal' })
  delete(@GetUser('id') userId: string, @Param('id') id: string) {
    return this.goalsService.delete(userId, id);
  }

  @Post(':id/milestones')
  @ApiOperation({ summary: 'Add a milestone to a goal' })
  addMilestone(@GetUser('id') userId: string, @Param('id') id: string, @Body() dto: CreateMilestoneDto) {
    return this.goalsService.addMilestone(id, userId, dto);
  }

  @Patch('milestones/:id')
  @ApiOperation({ summary: 'Update a specific milestone' })
  updateMilestone(@GetUser('id') userId: string, @Param('id') id: string, @Body() dto: UpdateMilestoneDto) {
    return this.goalsService.updateMilestone(id, userId, dto);
  }
}
