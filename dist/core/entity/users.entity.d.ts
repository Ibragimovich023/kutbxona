import { BaseEntity } from 'src/common/database/base.entity';
import { Borrow } from './borrow.entity';
import { BookHistory } from './book-history.entity';
import { AccessRoles } from 'src/common/enum/roles.enum';
export declare class User extends BaseEntity {
    full_name: string;
    email: string;
    password: string;
    isActive: boolean;
    role: AccessRoles;
    borrows: Borrow[];
    histories: BookHistory[];
}
