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
exports.BorrowService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const borrow_entity_1 = require("../../core/entity/borrow.entity");
const book_entity_1 = require("../../core/entity/book.entity");
const get_succes_res_1 = require("../../common/util/get-succes-res");
let BorrowService = class BorrowService {
    borrowRepo;
    bookRepo;
    constructor(borrowRepo, bookRepo) {
        this.borrowRepo = borrowRepo;
        this.bookRepo = bookRepo;
    }
    async createBorrow(createBorrowDto) {
        const book = await this.bookRepo.findOne({
            where: { id: createBorrowDto.bookId },
        });
        if (!book)
            throw new common_1.NotFoundException('Book not found');
        if (!book.available) {
            throw new common_1.BadRequestException('Book is not available to borrow');
        }
        book.available = false;
        await this.bookRepo.save(book);
        const borrow = this.borrowRepo.create(createBorrowDto);
        await this.borrowRepo.save(borrow);
        return (0, get_succes_res_1.getSuccessRes)(borrow, 201);
    }
    async findAll() {
        return this.borrowRepo.find({ relations: ['user', 'book'] });
    }
    async findOneById(id) {
        const borrow = await this.borrowRepo.findOne({
            where: { id },
            relations: ['user', 'book'],
        });
        if (!borrow)
            throw new common_1.NotFoundException('Borrow not found');
        return borrow;
    }
    async updateBorrow(id, updateBorrowDto) {
        const borrow = await this.findOneById(id);
        Object.assign(borrow, updateBorrowDto);
        await this.borrowRepo.save(borrow);
        return (0, get_succes_res_1.getSuccessRes)(borrow);
    }
    async returnBook(id) {
        const borrow = await this.findOneById(id);
        if (borrow.return_date) {
            throw new common_1.BadRequestException('Book already returned');
        }
        borrow.return_date = new Date();
        borrow.overdue = borrow.return_date > borrow.due_date;
        if (borrow.book) {
            borrow.book.available = true;
            await this.bookRepo.save(borrow.book);
        }
        await this.borrowRepo.save(borrow);
        return (0, get_succes_res_1.getSuccessRes)(borrow);
    }
    async deleteBorrow(id) {
        const borrow = await this.findOneById(id);
        await this.borrowRepo.remove(borrow);
        return (0, get_succes_res_1.getSuccessRes)({ message: 'Borrow deleted successfully' });
    }
};
exports.BorrowService = BorrowService;
exports.BorrowService = BorrowService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(borrow_entity_1.Borrow)),
    __param(1, (0, typeorm_1.InjectRepository)(book_entity_1.Book)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], BorrowService);
//# sourceMappingURL=borrow.service.js.map