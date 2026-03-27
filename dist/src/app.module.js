"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const config_1 = require("@nestjs/config");
const prisma_module_1 = require("./prisma/prisma.module");
const auth_module_1 = require("./modules/auth/auth.module");
const users_module_1 = require("./modules/users/users.module");
const checkins_module_1 = require("./modules/checkins/checkins.module");
const pain_module_1 = require("./modules/pain/pain.module");
const mental_module_1 = require("./modules/mental/mental.module");
const recovery_module_1 = require("./modules/recovery/recovery.module");
const goals_module_1 = require("./modules/goals/goals.module");
const journals_module_1 = require("./modules/journals/journals.module");
const resources_module_1 = require("./modules/resources/resources.module");
const ai_module_1 = require("./modules/ai/ai.module");
const notifications_module_1 = require("./modules/notifications/notifications.module");
const analytics_module_1 = require("./modules/analytics/analytics.module");
const supabase_auth_guard_1 = require("./common/guards/supabase-auth.guard");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: '.env',
            }),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            checkins_module_1.CheckinsModule,
            pain_module_1.PainModule,
            mental_module_1.MentalModule,
            recovery_module_1.RecoveryModule,
            goals_module_1.GoalsModule,
            journals_module_1.JournalsModule,
            resources_module_1.ResourcesModule,
            ai_module_1.AiModule,
            notifications_module_1.NotificationsModule,
            analytics_module_1.AnalyticsModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService, supabase_auth_guard_1.SupabaseAuthGuard],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map