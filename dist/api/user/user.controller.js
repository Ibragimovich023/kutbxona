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
exports.UserController = void 0;
const common_1 = require("@nestjs/common");
const user_service_1 = require("./user.service");
const create_user_dto_1 = require("./dto/create-user.dto");
const update_user_dto_1 = require("./dto/update-user.dto");
const swagger_1 = require("@nestjs/swagger");
const roles_guard_1 = require("../../common/guard/roles.guard");
const role_decorator_1 = require("../../infrastucture/decorator/role.decorator");
const roles_enum_1 = require("../../common/enum/roles.enum");
const signIn_dto_1 = require("../../common/dto/signIn.dto");
const get_cookie_decorator_1 = require("../../infrastucture/decorator/get-cookie.decorator");
const auth_service_1 = require("../auth/auth.service");
const get_request_user_decorator_1 = require("../../infrastucture/decorator/get-request-user.decorator");
const query_pagination_dto_1 = require("../../common/dto/query-pagination.dto");
const typeorm_1 = require("typeorm");
const auth_guard_1 = require("../../common/guard/auth.guard");
const typeorm_2 = require("@nestjs/typeorm");
const users_entity_1 = require("../../core/entity/users.entity");
let UserController = class UserController {
    userService;
    authService;
    userRepo;
    constructor(userService, authService, userRepo) {
        this.userService = userService;
        this.authService = authService;
        this.userRepo = userRepo;
    }
    register(dto) {
        return this.userService.register(dto);
    }
    signIn(dto, res) {
        return this.userService.signIn(dto, res);
    }
    findAll() {
        return this.userService.findAll();
    }
    findAllWithPagination(queryDto) {
        const { query, page, limit } = queryDto;
        const where = query
            ? { full_name: (0, typeorm_1.ILike)(`%${query}%`), isActive: true }
            : { isActive: true };
        return this.userService.findAllWithPagination({
            where,
            order: { createdAt: 'DESC' },
            select: { id: true, full_name: true, email: true, isActive: true },
            skip: page,
            take: limit,
        });
    }
    findOne(id) {
        return this.userService.findOneById(+id);
    }
    newToken(token) {
        return this.authService.newToken(this.userService.getRepository, token);
    }
    signOut(token, res) {
        return this.authService.signOut(this.userService.getRepository, token, res, 'userToken');
    }
    update(id, dto, user) {
        return this.userService.update(+id, dto);
    }
    remove(id, user) {
        return this.userService.delete(+id);
    }
};
exports.UserController = UserController;
__decorate([
    (0, common_1.Post)('register'),
    (0, swagger_1.ApiOperation)({ summary: 'Register new user' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.CREATED,
        schema: {
            example: { id: 1, email: 'test@mail.com', full_name: 'Test User' },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('signin'),
    (0, swagger_1.ApiOperation)({ summary: 'User login (get tokens)' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        schema: {
            example: {
                accessToken: 'jwt_token_here',
                refreshToken: 'refresh_token_here',
            },
        },
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [signIn_dto_1.SignInDto, Object]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "signIn", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    (0, role_decorator_1.Roles)(roles_enum_1.AccessRoles.SUPER_ADMIN),
    (0, common_1.Get)(),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all users' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], UserController.prototype, "findAll", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    (0, role_decorator_1.Roles)(roles_enum_1.AccessRoles.SUPER_ADMIN),
    (0, common_1.Get)('pagination'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get users with pagination' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_pagination_dto_1.QueryPaginationDto]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "findAllWithPagination", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    (0, role_decorator_1.Roles)(roles_enum_1.AccessRoles.SUPER_ADMIN, 'ID'),
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get user by ID' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)('token'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get new access token via refresh token' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        schema: { example: { accessToken: 'new_access_token' } },
    }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.UNAUTHORIZED,
        schema: {
            example: { message: 'Invalid refresh token', error: 'Unauthorized' },
        },
    }),
    __param(0, (0, get_cookie_decorator_1.CookieGetter)('userToken')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "newToken", null);
__decorate([
    (0, common_1.Post)('signout'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Sign out user' }),
    __param(0, (0, get_cookie_decorator_1.CookieGetter)('userToken')),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "signOut", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    (0, role_decorator_1.Roles)(roles_enum_1.AccessRoles.SUPER_ADMIN, 'ID'),
    (0, common_1.Patch)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Update user by ID' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, get_request_user_decorator_1.GetRequestUser)('user')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_user_dto_1.UpdateUserDto, Object]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "update", null);
__decorate([
    (0, common_1.UseGuards)(auth_guard_1.AuthGuard, roles_guard_1.RolesGuard),
    (0, role_decorator_1.Roles)(roles_enum_1.AccessRoles.SUPER_ADMIN),
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Hard delete user by ID' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, get_request_user_decorator_1.GetRequestUser)('user')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], UserController.prototype, "remove", null);
exports.UserController = UserController = __decorate([
    (0, swagger_1.ApiTags)('User'),
    (0, common_1.Controller)('user'),
    __param(2, (0, typeorm_2.InjectRepository)(users_entity_1.User)),
    __metadata("design:paramtypes", [user_service_1.UserService,
        auth_service_1.AuthService,
        typeorm_1.Repository])
], UserController);
//# sourceMappingURL=user.controller.js.map