import { BookService } from './book.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BookController {
    private readonly bookService;
    constructor(bookService: BookService);
    create(dto: CreateBookDto): Promise<import("../../core/entity/book.entity").Book>;
    findAll(): Promise<import("../../core/entity/book.entity").Book[]>;
    findOne(id: string): Promise<import("../../core/entity/book.entity").Book>;
    update(id: string, dto: UpdateBookDto): Promise<import("../../core/entity/book.entity").Book>;
    remove(id: string): Promise<import("../../core/entity/book.entity").Book>;
}
