import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { GetUser } from '../../common/decorators/user.decorator';

@ApiTags('analytics')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get('mood-trend')
  @ApiOperation({ summary: 'Get mood trend for the last 30 days' })
  getMoodTrend(@GetUser('id') userId: string) {
    return this.analyticsService.getMoodTrend(userId);
  }

  @Get('pain-trend')
  @ApiOperation({ summary: 'Get pain intensity trend for the last 30 days' })
  getPainTrend(@GetUser('id') userId: string) {
    return this.analyticsService.getPainTrend(userId);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get general recovery statistics' })
  getStats(@GetUser('id') userId: string) {
    return this.analyticsService.getStats(userId);
  }
}
