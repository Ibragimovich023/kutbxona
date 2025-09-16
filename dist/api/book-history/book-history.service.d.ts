import { Repository } from 'typeorm';
import { BookHistory } from 'src/core/entity/book-history.entity';
import { CreateBookHistoryDto } from './dto/create-book-history.dto';
import { UpdateBookHistoryDto } from './dto/update-book-history.dto';
export declare class BookHistoryService {
    private readonly bookHistoryRepo;
    constructor(bookHistoryRepo: Repository<BookHistory>);
    create(dto: CreateBookHistoryDto): Promise<BookHistory>;
    findAll(): Promise<BookHistory[]>;
    findOne(id: string): Promise<BookHistory>;
    update(id: string, dto: UpdateBookHistoryDto): Promise<BookHistory & UpdateBookHistoryDto>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
