import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ResourcesService } from './resources.service';
import { SupabaseAuthGuard } from '../../common/guards/supabase-auth.guard';
import { GetUser } from '../../common/decorators/user.decorator';
import { UpdateResourceProgressDto } from './dto/resource.dto';

@ApiTags('resources')
@ApiBearerAuth()
@UseGuards(SupabaseAuthGuard)
@Controller('resources')
export class ResourcesController {
  constructor(private readonly resourcesService: ResourcesService) {}

  @Get()
  @ApiOperation({ summary: 'List all resources' })
  getAll() {
    return this.resourcesService.getAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get details of a specific resource' })
  getOne(@Param('id') id: string) {
    return this.resourcesService.getOne(id);
  }

  @Post('progress')
  @ApiOperation({ summary: 'Update progress for a resource' })
  updateProgress(@GetUser('id') userId: string, @Body() dto: UpdateResourceProgressDto) {
    return this.resourcesService.updateProgress(userId, dto);
  }

  @Get('my-progress')
  @ApiOperation({ summary: 'Get current user resource progress' })
  getUserProgress(@GetUser('id') userId: string) {
    return this.resourcesService.getUserProgress(userId);
  }
}
