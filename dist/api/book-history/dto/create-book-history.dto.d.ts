export declare class CreateBookHistoryDto {
    userId: string;
    bookId: string;
    borrow_date: Date;
    due_date: Date;
    return_date: Date;
    overdue: boolean;
}
