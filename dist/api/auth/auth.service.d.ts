import { Response } from 'express';
import { TokenService } from 'src/common/token/token';
import { Repository } from 'typeorm';
import type { Cache } from 'cache-manager';
export declare class AuthService {
    private readonly jwt;
    private readonly cacheManager;
    constructor(jwt: TokenService, cacheManager: Cache);
    newToken(repository: Repository<any>, token: string): Promise<import("../../common/interface/response.interface").IResponse>;
    signOut(repository: Repository<any>, token: string, res: Response, tokenKey: string): Promise<import("../../common/interface/response.interface").IResponse>;
    saveOtp(email: string, otp: string): Promise<{
        message: string;
    }>;
    verifyOtp(email: string, otp: string): Promise<boolean>;
    resetPassword(repository: Repository<any>, email: string, newPassword: string): Promise<{
        message: string;
    }>;
}
