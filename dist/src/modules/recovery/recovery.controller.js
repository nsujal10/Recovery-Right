"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecoveryController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const recovery_service_1 = require("./recovery.service");
const supabase_auth_guard_1 = require("../../common/guards/supabase-auth.guard");
const user_decorator_1 = require("../../common/decorators/user.decorator");
const recovery_dto_1 = require("./dto/recovery.dto");
let RecoveryController = class RecoveryController {
    recoveryService;
    constructor(recoveryService) {
        this.recoveryService = recoveryService;
    }
    getPlans() {
        return this.recoveryService.getPlans();
    }
    getPlan(id) {
        return this.recoveryService.getPlan(id);
    }
    getUserProgress(userId) {
        return this.recoveryService.getUserProgress(userId);
    }
    updateProgress(userId, dto) {
        return this.recoveryService.updateProgress(userId, dto);
    }
    patchProgress(userId, taskId, completed) {
        return this.recoveryService.updateProgress(userId, { taskId, completed });
    }
};
exports.RecoveryController = RecoveryController;
__decorate([
    (0, common_1.Get)('plans'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all recovery plans' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], RecoveryController.prototype, "getPlans", null);
__decorate([
    (0, common_1.Get)('plans/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get details of a recovery plan' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RecoveryController.prototype, "getPlan", null);
__decorate([
    (0, common_1.Get)('progress'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current user recovery progress' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], RecoveryController.prototype, "getUserProgress", null);
__decorate([
    (0, common_1.Post)('progress'),
    (0, swagger_1.ApiOperation)({ summary: 'Create or update task progress' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, recovery_dto_1.UpdateTaskProgressDto]),
    __metadata("design:returntype", void 0)
], RecoveryController.prototype, "updateProgress", null);
__decorate([
    (0, common_1.Patch)('progress/:taskId'),
    (0, swagger_1.ApiOperation)({ summary: 'Update progress for a specific task' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Param)('taskId')),
    __param(2, (0, common_1.Body)('completed')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Boolean]),
    __metadata("design:returntype", void 0)
], RecoveryController.prototype, "patchProgress", null);
exports.RecoveryController = RecoveryController = __decorate([
    (0, swagger_1.ApiTags)('recovery'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(supabase_auth_guard_1.SupabaseAuthGuard),
    (0, common_1.Controller)('recovery'),
    __metadata("design:paramtypes", [recovery_service_1.RecoveryService])
], RecoveryController);
//# sourceMappingURL=recovery.controller.js.map