import { BaseEntity } from 'src/common/database/base.entity';
import { User } from './users.entity';
import { Book } from './book.entity';
export declare class Borrow extends BaseEntity {
    user: User;
    book: Book;
    borrow_date: Date;
    due_date: Date;
    return_date: Date;
    overdue: boolean;
    users: User;
}
