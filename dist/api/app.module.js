"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const index_1 = require("../config/index");
const jwt_1 = require("@nestjs/jwt");
const user_module_1 = require("../api/user/user.module");
const book_module_1 = require("../api/book/book.module");
const book_history_module_1 = require("../api/book-history/book-history.module");
const borrow_module_1 = require("./borrow/borrow.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                url: String(index_1.config.DB_URI),
                autoLoadEntities: true,
                synchronize: index_1.config.DB_SYNC,
            }),
            jwt_1.JwtModule.register({
                global: true,
            }),
            user_module_1.UserModule,
            book_module_1.BookModule,
            book_history_module_1.BookHistoryModule,
            borrow_module_1.BorrowModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map