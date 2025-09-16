import { BorrowService } from './borrow.service';
import { CreateBorrowDto } from './dto/create-borrow.dto';
import { UpdateBorrowDto } from './dto/update-borrow.dto';
export declare class BorrowController {
    private readonly borrowService;
    constructor(borrowService: BorrowService);
    create(createBorrowDto: CreateBorrowDto): Promise<import("../../common/interface/response.interface").IResponse>;
    findAll(): Promise<import("../../core/entity/borrow.entity").Borrow[]>;
    findOne(id: string): Promise<import("../../core/entity/borrow.entity").Borrow>;
    update(id: string, updateBorrowDto: UpdateBorrowDto): Promise<import("../../common/interface/response.interface").IResponse>;
    returnBook(id: string): Promise<import("../../common/interface/response.interface").IResponse>;
    remove(id: string): Promise<import("../../common/interface/response.interface").IResponse>;
}
