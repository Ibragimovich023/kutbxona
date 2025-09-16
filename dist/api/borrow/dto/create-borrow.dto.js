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
exports.CreateBorrowDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateBorrowDto {
    userId;
    bookId;
    borrow_date;
    due_date;
}
exports.CreateBorrowDto = CreateBorrowDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the user borrowing the book',
        example: 'f3c6a63e-9b25-4c7a-8c31-5f0c3b2e4a01',
    }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateBorrowDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the book being borrowed',
        example: 'b2a9f1f0-234a-4e3e-9fcd-1a7b47a83c45',
    }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateBorrowDto.prototype, "bookId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Borrow date (ISO format)',
        example: '2025-09-16T10:00:00.000Z',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CreateBorrowDto.prototype, "borrow_date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Due date for returning the book (ISO format)',
        example: '2025-09-23T10:00:00.000Z',
    }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CreateBorrowDto.prototype, "due_date", void 0);
//# sourceMappingURL=create-borrow.dto.js.map