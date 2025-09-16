import { BaseEntity } from 'src/common/database/base.entity';
import { User } from './users.entity';
import { Book } from './book.entity';
export declare enum HistoryAction {
    BORROW = "borrow",
    RETURN = "return"
}
export declare class BookHistory extends BaseEntity {
    book: Book;
    user: User;
    action: HistoryAction;
    date: Date;
    borrow_date: Date;
}
