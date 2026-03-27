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
exports.MentalController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const mental_service_1 = require("./mental.service");
const supabase_auth_guard_1 = require("../../common/guards/supabase-auth.guard");
const user_decorator_1 = require("../../common/decorators/user.decorator");
const mental_dto_1 = require("./dto/mental.dto");
let MentalController = class MentalController {
    mentalService;
    constructor(mentalService) {
        this.mentalService = mentalService;
    }
    create(userId, dto) {
        return this.mentalService.create(userId, dto);
    }
    getAll(userId) {
        return this.mentalService.getAll(userId);
    }
    getOne(userId, id) {
        return this.mentalService.getOne(userId, id);
    }
};
exports.MentalController = MentalController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a mental health log' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, mental_dto_1.CreateMentalLogDto]),
    __metadata("design:returntype", void 0)
], MentalController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List all mental health logs' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MentalController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get details of a specific mental health log' }),
    __param(0, (0, user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], MentalController.prototype, "getOne", null);
exports.MentalController = MentalController = __decorate([
    (0, swagger_1.ApiTags)('mental'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(supabase_auth_guard_1.SupabaseAuthGuard),
    (0, common_1.Controller)('mental'),
    __metadata("design:paramtypes", [mental_service_1.MentalService])
], MentalController);
//# sourceMappingURL=mental.controller.js.map