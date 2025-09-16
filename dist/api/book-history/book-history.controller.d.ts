import { BookHistoryService } from './book-history.service';
import { CreateBookHistoryDto } from './dto/create-book-history.dto';
import { UpdateBookHistoryDto } from './dto/update-book-history.dto';
export declare class BookHistoryController {
    private readonly bookHistoryService;
    constructor(bookHistoryService: BookHistoryService);
    create(dto: CreateBookHistoryDto): Promise<import("../../core/entity/book-history.entity").BookHistory>;
    findAll(): Promise<import("../../core/entity/book-history.entity").BookHistory[]>;
    findOne(id: string): Promise<import("../../core/entity/book-history.entity").BookHistory>;
    update(id: string, dto: UpdateBookHistoryDto): Promise<import("../../core/entity/book-history.entity").BookHistory & UpdateBookHistoryDto>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
