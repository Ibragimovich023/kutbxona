import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { SignInDto } from 'src/common/dto/signIn.dto';
import type { Response } from 'express';
import { AuthService } from '../auth/auth.service';
import type { IToken } from 'src/common/interface/token.interface';
import { QueryPaginationDto } from 'src/common/dto/query-pagination.dto';
import { Repository } from 'typeorm';
import { User } from 'src/core/entity/users.entity';
export declare class UserController {
    private readonly userService;
    private readonly authService;
    private readonly userRepo;
    constructor(userService: UserService, authService: AuthService, userRepo: Repository<User>);
    register(dto: CreateUserDto): Promise<import("../../common/interface/response.interface").IResponse>;
    signIn(dto: SignInDto, res: Response): Promise<import("../../common/interface/response.interface").IResponse>;
    findAll(): Promise<import("../../infrastucture/response/succes.interface").ISuccess>;
    findAllWithPagination(queryDto: QueryPaginationDto): Promise<import("../../infrastucture/response/succes.interface").IResponsePagination>;
    findOne(id: string): Promise<import("../../infrastucture/response/succes.interface").ISuccess>;
    newToken(token: string): Promise<import("../../common/interface/response.interface").IResponse>;
    signOut(token: string, res: Response): Promise<import("../../common/interface/response.interface").IResponse>;
    update(id: string, dto: UpdateUserDto, user: IToken): Promise<import("../../infrastucture/response/succes.interface").ISuccess>;
    remove(id: string, user: IToken): Promise<import("../../infrastucture/response/succes.interface").ISuccess>;
}
