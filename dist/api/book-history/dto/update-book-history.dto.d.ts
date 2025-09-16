import { CreateBookHistoryDto } from './create-book-history.dto';
declare const UpdateBookHistoryDto_base: import("@nestjs/common").Type<Partial<CreateBookHistoryDto>>;
export declare class UpdateBookHistoryDto extends UpdateBookHistoryDto_base {
    return_date?: Date;
    overdue?: boolean;
}
export {};
