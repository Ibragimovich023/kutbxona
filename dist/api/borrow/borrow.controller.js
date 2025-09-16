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
exports.BorrowController = void 0;
const common_1 = require("@nestjs/common");
const borrow_service_1 = require("./borrow.service");
const create_borrow_dto_1 = require("./dto/create-borrow.dto");
const update_borrow_dto_1 = require("./dto/update-borrow.dto");
const swagger_1 = require("@nestjs/swagger");
let BorrowController = class BorrowController {
    borrowService;
    constructor(borrowService) {
        this.borrowService = borrowService;
    }
    create(createBorrowDto) {
        return this.borrowService.createBorrow(createBorrowDto);
    }
    findAll() {
        return this.borrowService.findAll();
    }
    findOne(id) {
        return this.borrowService.findOneById(id);
    }
    update(id, updateBorrowDto) {
        return this.borrowService.updateBorrow(id, updateBorrowDto);
    }
    returnBook(id) {
        return this.borrowService.returnBook(id);
    }
    remove(id) {
        return this.borrowService.deleteBorrow(id);
    }
};
exports.BorrowController = BorrowController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Borrow a book' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Book borrowed successfully',
        schema: {
            example: {
                id: 'uuid',
                userId: 'uuid',
                bookId: 'uuid',
                borrow_date: '2025-09-16T10:00:00.000Z',
                due_date: '2025-09-23T10:00:00.000Z',
                return_date: null,
                overdue: false,
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_borrow_dto_1.CreateBorrowDto]),
    __metadata("design:returntype", void 0)
], BorrowController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all borrowed books' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BorrowController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get borrow by ID' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BorrowController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update borrow by ID' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_borrow_dto_1.UpdateBorrowDto]),
    __metadata("design:returntype", void 0)
], BorrowController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/return'),
    (0, swagger_1.ApiOperation)({ summary: 'Return a borrowed book' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BorrowController.prototype, "returnBook", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete borrow by ID' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BorrowController.prototype, "remove", null);
exports.BorrowController = BorrowController = __decorate([
    (0, swagger_1.ApiTags)('Borrow'),
    (0, common_1.Controller)('borrows'),
    __metadata("design:paramtypes", [borrow_service_1.BorrowService])
], BorrowController);
//# sourceMappingURL=borrow.controller.js.map