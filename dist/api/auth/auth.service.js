"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const token_1 = require("../../common/token/token");
const get_succes_res_1 = require("../../common/util/get-succes-res");
const config_1 = require("../../config");
const bcrypt = __importStar(require("bcrypt"));
const cache_manager_1 = require("@nestjs/cache-manager");
let AuthService = class AuthService {
    jwt;
    cacheManager;
    constructor(jwt, cacheManager) {
        this.jwt = jwt;
        this.cacheManager = cacheManager;
    }
    async newToken(repository, token) {
        const data = await this.jwt.verifyToken(token, config_1.config.REFRESH_TOKEN_SECRET_KEY);
        if (!data) {
            throw new common_1.UnauthorizedException('Refresh token expired');
        }
        const user = await repository.findOne({ where: { id: data?.id } });
        if (!user) {
            throw new common_1.ForbiddenException('Forbidden user');
        }
        const paylod = {
            id: user.id,
            isActive: user.isActive,
            role: user.roles,
        };
        const accessToken = await this.jwt.accessToken(paylod);
        return (0, get_succes_res_1.getSuccessRes)({ token: accessToken });
    }
    async signOut(repository, token, res, tokenKey) {
        const data = await this.jwt.verifyToken(token, config_1.config.ACCESS_TOKEN_SECRET_KEY);
        if (!data) {
            throw new common_1.UnauthorizedException('Refresh token expired');
        }
        const user = await repository.findOne({ where: { id: data?.id } });
        if (!user) {
            throw new common_1.ForbiddenException('Forbidden user');
        }
        res.clearCookie(tokenKey);
        return (0, get_succes_res_1.getSuccessRes)({});
    }
    async saveOtp(email, otp) {
        await this.cacheManager.set(`otp:${email}`, otp, 1000 * 60 * 5);
        return { message: 'OTP saqlandi' };
    }
    async verifyOtp(email, otp) {
        const savedOtp = await this.cacheManager.get(`otp:${email}`);
        if (!savedOtp)
            throw new common_1.BadRequestException('OTP expired');
        if (savedOtp !== otp)
            throw new common_1.BadRequestException('OPT incorrect');
        await this.cacheManager.del(`otp:${email}`);
        return true;
    }
    async resetPassword(repository, email, newPassword) {
        const user = await repository.findOne({ where: { email } });
        if (!user)
            throw new common_1.BadRequestException('User not found');
        const hashed = await bcrypt.hash(newPassword, 10);
        user.password = hashed;
        await repository.save(user);
        return { message: 'password successfully changed' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [token_1.TokenService, Object])
], AuthService);
//# sourceMappingURL=auth.service.js.map