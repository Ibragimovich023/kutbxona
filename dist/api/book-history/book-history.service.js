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
exports.BookHistoryService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const book_history_entity_1 = require("../../core/entity/book-history.entity");
let BookHistoryService = class BookHistoryService {
    bookHistoryRepo;
    constructor(bookHistoryRepo) {
        this.bookHistoryRepo = bookHistoryRepo;
    }
    async create(dto) {
        const bookHistory = this.bookHistoryRepo.create(dto);
        return await this.bookHistoryRepo.save(bookHistory);
    }
    async findAll() {
        return await this.bookHistoryRepo.find({
            relations: ['user', 'book'],
            order: { borrow_date: 'DESC' },
        });
    }
    async findOne(id) {
        const bookHistory = await this.bookHistoryRepo.findOne({
            where: { id },
            relations: ['user', 'book'],
        });
        if (!bookHistory) {
            throw new common_1.NotFoundException(`BookHistory with ID ${id} not found`);
        }
        return bookHistory;
    }
    async update(id, dto) {
        const bookHistory = await this.findOne(id);
        const updated = Object.assign(bookHistory, dto);
        return await this.bookHistoryRepo.save(updated);
    }
    async remove(id) {
        const bookHistory = await this.findOne(id);
        await this.bookHistoryRepo.remove(bookHistory);
        return { message: 'Book history deleted successfully' };
    }
};
exports.BookHistoryService = BookHistoryService;
exports.BookHistoryService = BookHistoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(book_history_entity_1.BookHistory)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], BookHistoryService);
//# sourceMappingURL=book-history.service.js.map