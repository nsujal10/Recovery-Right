import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { CheckinsModule } from './modules/checkins/checkins.module';
import { PainModule } from './modules/pain/pain.module';
import { MentalModule } from './modules/mental/mental.module';
import { RecoveryModule } from './modules/recovery/recovery.module';
import { GoalsModule } from './modules/goals/goals.module';
import { JournalsModule } from './modules/journals/journals.module';
import { ResourcesModule } from './modules/resources/resources.module';
import { AiModule } from './modules/ai/ai.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { SupabaseAuthGuard } from './common/guards/supabase-auth.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    CheckinsModule,
    PainModule,
    MentalModule,
    RecoveryModule,
    GoalsModule,
    JournalsModule,
    ResourcesModule,
    AiModule,
    NotificationsModule,
    AnalyticsModule,
  ],
  controllers: [AppController],
  providers: [AppService, SupabaseAuthGuard],
})
export class AppModule {}
