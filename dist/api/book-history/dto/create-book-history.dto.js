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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateBookHistoryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateBookHistoryDto {
    userId;
    bookId;
    borrow_date;
    due_date;
    return_date;
    overdue;
}
exports.CreateBookHistoryDto = CreateBookHistoryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the user who borrowed the book',
        example: '7c3f5c9d-5f41-42c3-84d1-5de88f2c1234',
    }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateBookHistoryDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the borrowed book',
        example: 'd2a5b2b1-9c3a-4f12-91f1-0bda2f4b5678',
    }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateBookHistoryDto.prototype, "bookId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Borrow date (ISO format)',
        example: '2025-09-16T10:00:00.000Z',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CreateBookHistoryDto.prototype, "borrow_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Due date for returning the book (ISO format)',
        example: '2025-09-23T10:00:00.000Z',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CreateBookHistoryDto.prototype, "due_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Return date of the book (ISO format)',
        example: '2025-09-21T14:20:00.000Z',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CreateBookHistoryDto.prototype, "return_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Indicates whether the book was returned overdue',
        example: false,
    }),
    __metadata("design:type", Boolean)
], CreateBookHistoryDto.prototype, "overdue", void 0);
//# sourceMappingURL=create-book-history.dto.js.map