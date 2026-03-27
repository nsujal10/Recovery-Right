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
exports.PainController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const pain_service_1 = require("./pain.service");
const supabase_auth_guard_1 = require("../../common/guards/supabase-auth.guard");
const user_decorator_1 = require("../../common/decorators/user.decorator");
const pain_dto_1 = require("./dto/pain.dto");
let PainController = class PainController {
    painService;
    constructor(painService) {
        this.painService = painService;
    }
    create(userId, dto) {
        return this.painService.create(userId, dto);
    }
    getAll(userId) {
        return this.painService.getAll(userId);
    }
    getOne(userId, id) {
        return this.painService.getOne(userId, id);
    }
};
exports.PainController = PainController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a pain log' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, pain_dto_1.CreatePainLogDto]),
    __metadata("design:returntype", void 0)
], PainController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List all pain logs' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PainController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get details of a specific pain log' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], PainController.prototype, "getOne", null);
exports.PainController = PainController = __decorate([
    (0, swagger_1.ApiTags)('pain'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(supabase_auth_guard_1.SupabaseAuthGuard),
    (0, common_1.Controller)('pain'),
    __metadata("design:paramtypes", [pain_service_1.PainService])
], PainController);
//# sourceMappingURL=pain.controller.js.map