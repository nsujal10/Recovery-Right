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
exports.CheckinsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const checkins_service_1 = require("./checkins.service");
const supabase_auth_guard_1 = require("../../common/guards/supabase-auth.guard");
const user_decorator_1 = require("../../common/decorators/user.decorator");
const checkin_dto_1 = require("./dto/checkin.dto");
let CheckinsController = class CheckinsController {
    checkinsService;
    constructor(checkinsService) {
        this.checkinsService = checkinsService;
    }
    create(userId, dto) {
        return this.checkinsService.create(userId, dto);
    }
    getAll(userId) {
        return this.checkinsService.getAll(userId);
    }
    getToday(userId) {
        return this.checkinsService.getToday(userId);
    }
    getStreak(userId) {
        return this.checkinsService.getStreak(userId);
    }
};
exports.CheckinsController = CheckinsController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a daily check-in' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, checkin_dto_1.CreateCheckinDto]),
    __metadata("design:returntype", void 0)
], CheckinsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all user check-ins' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CheckinsController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)('today'),
    (0, swagger_1.ApiOperation)({ summary: 'Get today\'s check-in' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CheckinsController.prototype, "getToday", null);
__decorate([
    (0, common_1.Get)('streak'),
    (0, swagger_1.ApiOperation)({ summary: 'Get current check-in streak' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CheckinsController.prototype, "getStreak", null);
exports.CheckinsController = CheckinsController = __decorate([
    (0, swagger_1.ApiTags)('checkins'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(supabase_auth_guard_1.SupabaseAuthGuard),
    (0, common_1.Controller)('checkins'),
    __metadata("design:paramtypes", [checkins_service_1.CheckinsService])
], CheckinsController);
//# sourceMappingURL=checkins.controller.js.map