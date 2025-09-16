import { AccessRoles } from 'src/common/enum/roles.enum';
export declare class UpdateUserDto {
    full_name?: string;
    email?: string;
    password?: string;
    isActive?: boolean;
    role?: AccessRoles;
}
