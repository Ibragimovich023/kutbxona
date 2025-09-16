"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookHistoryModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const book_history_entity_1 = require("../../core/entity/book-history.entity");
const book_history_service_1 = require("./book-history.service");
const book_history_controller_1 = require("./book-history.controller");
let BookHistoryModule = class BookHistoryModule {
};
exports.BookHistoryModule = BookHistoryModule;
exports.BookHistoryModule = BookHistoryModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([book_history_entity_1.BookHistory])],
        providers: [book_history_service_1.BookHistoryService],
        controllers: [book_history_controller_1.BookHistoryController],
        exports: [book_history_service_1.BookHistoryService],
    })
], BookHistoryModule);
//# sourceMappingURL=book-history.module.js.map