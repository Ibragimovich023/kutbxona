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
exports.BookHistoryController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const book_history_service_1 = require("./book-history.service");
const create_book_history_dto_1 = require("./dto/create-book-history.dto");
const update_book_history_dto_1 = require("./dto/update-book-history.dto");
let BookHistoryController = class BookHistoryController {
    bookHistoryService;
    constructor(bookHistoryService) {
        this.bookHistoryService = bookHistoryService;
    }
    create(dto) {
        return this.bookHistoryService.create(dto);
    }
    findAll() {
        return this.bookHistoryService.findAll();
    }
    findOne(id) {
        return this.bookHistoryService.findOne(id);
    }
    update(id, dto) {
        return this.bookHistoryService.update(id, dto);
    }
    remove(id) {
        return this.bookHistoryService.remove(id);
    }
};
exports.BookHistoryController = BookHistoryController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create new book history record' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.CREATED,
        schema: {
            example: {
                id: 'uuid',
                userId: 'uuid',
                bookId: 'uuid',
                borrow_date: '2025-09-16T10:00:00.000Z',
                due_date: '2025-09-23T10:00:00.000Z',
                return_date: '2025-09-21T14:20:00.000Z',
                overdue: false,
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_book_history_dto_1.CreateBookHistoryDto]),
    __metadata("design:returntype", void 0)
], BookHistoryController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all book history records' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        schema: {
            example: [
                {
                    id: 'uuid',
                    userId: 'uuid',
                    bookId: 'uuid',
                    borrow_date: '2025-09-16T10:00:00.000Z',
                    due_date: '2025-09-23T10:00:00.000Z',
                    return_date: '2025-09-21T14:20:00.000Z',
                    overdue: false,
                },
            ],
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BookHistoryController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get book history record by ID' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        schema: {
            example: {
                id: 'uuid',
                userId: 'uuid',
                bookId: 'uuid',
                borrow_date: '2025-09-16T10:00:00.000Z',
                due_date: '2025-09-23T10:00:00.000Z',
                return_date: '2025-09-21T14:20:00.000Z',
                overdue: false,
            },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BookHistoryController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update book history record' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        schema: {
            example: {
                id: 'uuid',
                userId: 'uuid',
                bookId: 'uuid',
                borrow_date: '2025-09-16T10:00:00.000Z',
                due_date: '2025-09-23T10:00:00.000Z',
                return_date: '2025-09-22T12:00:00.000Z',
                overdue: true,
            },
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_book_history_dto_1.UpdateBookHistoryDto]),
    __metadata("design:returntype", void 0)
], BookHistoryController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete book history record' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        schema: { example: { message: 'Book history deleted successfully' } },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BookHistoryController.prototype, "remove", null);
exports.BookHistoryController = BookHistoryController = __decorate([
    (0, swagger_1.ApiTags)('BookHistory'),
    (0, common_1.Controller)('book-history'),
    __metadata("design:paramtypes", [book_history_service_1.BookHistoryService])
], BookHistoryController);
//# sourceMappingURL=book-history.controller.js.map