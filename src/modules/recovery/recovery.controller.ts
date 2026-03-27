import { Controller, Get, Post, Patch, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { RecoveryService } from './recovery.service';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { GetUser } from '../../common/decorators/user.decorator';
import { UpdateTaskProgressDto } from './dto/recovery.dto';

@ApiTags('recovery')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('recovery')
export class RecoveryController {
  constructor(private readonly recoveryService: RecoveryService) {}

  @Get('plans')
  @ApiOperation({ summary: 'Get all recovery plans' })
  getPlans() {
    return this.recoveryService.getPlans();
  }

  @Get('plans/:id')
  @ApiOperation({ summary: 'Get details of a recovery plan' })
  getPlan(@Param('id') id: string) {
    return this.recoveryService.getPlan(id);
  }

  @Get('progress')
  @ApiOperation({ summary: 'Get current user recovery progress' })
  getUserProgress(@GetUser('id') userId: string) {
    return this.recoveryService.getUserProgress(userId);
  }

  @Post('progress')
  @ApiOperation({ summary: 'Create or update task progress' })
  updateProgress(@GetUser('id') userId: string, @Body() dto: UpdateTaskProgressDto) {
    return this.recoveryService.updateProgress(userId, dto);
  }

  @Patch('progress/:taskId')
  @ApiOperation({ summary: 'Update progress for a specific task' })
  patchProgress(
    @GetUser('id') userId: string,
    @Param('taskId') taskId: string,
    @Body('completed') completed: boolean,
  ) {
    return this.recoveryService.updateProgress(userId, { taskId, completed });
  }
}
