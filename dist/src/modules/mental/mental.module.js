"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MentalModule = void 0;
const common_1 = require("@nestjs/common");
const mental_controller_1 = require("./mental.controller");
const mental_service_1 = require("./mental.service");
let MentalModule = class MentalModule {
};
exports.MentalModule = MentalModule;
exports.MentalModule = MentalModule = __decorate([
    (0, common_1.Module)({
        controllers: [mental_controller_1.MentalController],
        providers: [mental_service_1.MentalService]
    })
], MentalModule);
//# sourceMappingURL=mental.module.js.map