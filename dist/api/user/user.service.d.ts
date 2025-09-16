import { Repository } from 'typeorm';
import { User } from 'src/core/entity/users.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { CryptoService } from 'src/common/bcrypt/Crypto';
import { TokenService } from 'src/common/token/token';
import { SignInDto } from 'src/common/dto/signIn.dto';
import { Response } from 'express';
import { IToken } from 'src/common/interface/token.interface';
import { BaseService } from 'src/infrastucture/base/base.service';
export declare class UserService extends BaseService<CreateUserDto, UpdateUserDto, User> {
    private readonly userRepo;
    private readonly crypto;
    private readonly tokenService;
    constructor(userRepo: Repository<User>, crypto: CryptoService, tokenService: TokenService);
    register(dto: CreateUserDto): Promise<import("../../common/interface/response.interface").IResponse>;
    signIn(dto: SignInDto, res: Response): Promise<import("../../common/interface/response.interface").IResponse>;
    updateUser(id: number, dto: UpdateUserDto, user: IToken): Promise<import("../../common/interface/response.interface").IResponse>;
    deleteUser(id: number, user: IToken): Promise<import("../../common/interface/response.interface").IResponse>;
}
