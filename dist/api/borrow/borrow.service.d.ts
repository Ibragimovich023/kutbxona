import { Repository } from 'typeorm';
import { Borrow } from 'src/core/entity/borrow.entity';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { UpdateBorrowDto } from './dto/update-borrow.dto';
import { Book } from 'src/core/entity/book.entity';
export declare class BorrowService {
    private readonly borrowRepo;
    private readonly bookRepo;
    constructor(borrowRepo: Repository<Borrow>, bookRepo: Repository<Book>);
    createBorrow(createBorrowDto: CreateBorrowDto): Promise<import("../../common/interface/response.interface").IResponse>;
    findAll(): Promise<Borrow[]>;
    findOneById(id: string): Promise<Borrow>;
    updateBorrow(id: string, updateBorrowDto: UpdateBorrowDto): Promise<import("../../common/interface/response.interface").IResponse>;
    returnBook(id: string): Promise<import("../../common/interface/response.interface").IResponse>;
    deleteBorrow(id: string): Promise<import("../../common/interface/response.interface").IResponse>;
}
