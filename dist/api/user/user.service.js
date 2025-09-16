"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const users_entity_1 = require("../../core/entity/users.entity");
const Crypto_1 = require("../../common/bcrypt/Crypto");
const token_1 = require("../../common/token/token");
const get_succes_res_1 = require("../../common/util/get-succes-res");
const base_service_1 = require("../../infrastucture/base/base.service");
let UserService = class UserService extends base_service_1.BaseService {
    userRepo;
    crypto;
    tokenService;
    constructor(userRepo, crypto, tokenService) {
        super(userRepo);
        this.userRepo = userRepo;
        this.crypto = crypto;
        this.tokenService = tokenService;
    }
    async register(dto) {
        const exists = await this.userRepo.findOne({ where: { email: dto.email } });
        if (exists)
            throw new common_1.ConflictException('Email already registered');
        const hashedPassword = await this.crypto.encrypt(dto.password);
        const newUser = this.userRepo.create({
            ...dto,
            password: hashedPassword,
        });
        await this.userRepo.save(newUser);
        return (0, get_succes_res_1.getSuccessRes)(newUser, 201);
    }
    async signIn(dto, res) {
        const user = await this.userRepo.findOne({
            where: { email: dto.username },
        });
        if (!user)
            throw new common_1.BadRequestException('User not found');
        const match = await this.crypto.decrypt(dto.password, user?.password || '');
        if (!match)
            throw new common_1.BadRequestException('Invalid password');
        const payload = {
            id: user.id,
            isActive: user.isActive,
            role: user.role,
        };
        const accessToken = await this.tokenService.accessToken(payload);
        const refreshToken = await this.tokenService.refreshToken(payload);
        await this.tokenService.writeCookie(res, 'userToken', refreshToken, 15);
        return (0, get_succes_res_1.getSuccessRes)({ token: accessToken });
    }
    async updateUser(id, dto, user) {
        const entity = await this.userRepo.findOne({ where: { id: id } });
        if (!entity)
            throw new common_1.NotFoundException('User not found');
        if (dto.password) {
            entity.password = await this.crypto.encrypt(dto.password);
        }
        if (dto.full_name)
            entity.full_name = dto.full_name;
        if (dto.role && user.role === 'SuperAdmin') {
            entity.role = dto.role;
        }
        if (dto.isActive !== undefined && user.role === 'SuperAdmin') {
            entity.isActive = dto.isActive;
        }
        await this.userRepo.save(entity);
        return (0, get_succes_res_1.getSuccessRes)(entity);
    }
    async deleteUser(id, user) {
        if (user.role !== 'SuperAdmin' && user.role !== 'Admin') {
            throw new common_1.BadRequestException('Access denied');
        }
        const entity = await this.userRepo.findOne({ where: { id: id } });
        if (!entity)
            throw new common_1.NotFoundException('User not found');
        await this.userRepo.delete(id);
        return (0, get_succes_res_1.getSuccessRes)({ message: 'User deleted' });
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(users_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        Crypto_1.CryptoService,
        token_1.TokenService])
], UserService);
//# sourceMappingURL=user.service.js.map