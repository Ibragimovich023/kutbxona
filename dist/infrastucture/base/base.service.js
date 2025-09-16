"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseService = void 0;
const common_1 = require("@nestjs/common");
const pagination_1 = require("../pagination");
const get_succes_res_1 = require("../../common/util/get-succes-res");
class BaseService {
    repository;
    constructor(repository) {
        this.repository = repository;
    }
    get getRepository() {
        return this.repository;
    }
    async create(dto) {
        let data = this.repository.create({
            ...dto,
        });
        data = await this.repository.save(data);
        return (0, get_succes_res_1.getSuccessRes)({ data }, 201);
    }
    async findAll(options) {
        const data = (await this.repository.find({
            ...options,
        }));
        return (0, get_succes_res_1.getSuccessRes)(data);
    }
    async findAllWithPagination(options) {
        return await pagination_1.RepositoryPager.findAll(this.getRepository, options);
    }
    async findOneBy(options) {
        const data = (await this.repository.findOne({
            select: options.select || {},
            relations: options.relations || [],
            where: options.where,
        }));
        if (!data) {
            throw new common_1.HttpException('not found', 404);
        }
        return (0, get_succes_res_1.getSuccessRes)(data);
    }
    async findOneById(id, options) {
        const data = (await this.repository.findOne({
            select: options?.select || {},
            relations: options?.relations || [],
            where: { id, ...options?.where },
        }));
        if (!data) {
            throw new common_1.HttpException('not found', 404);
        }
        return (0, get_succes_res_1.getSuccessRes)(data);
    }
    async update(id, dto) {
        await this.findOneById(id);
        await this.repository.update(id, dto);
        const data = await this.repository.findOne({ where: { id } });
        return (0, get_succes_res_1.getSuccessRes)(data);
    }
    async delete(id) {
        await this.findOneById(id);
        (await this.repository.delete(id));
        return (0, get_succes_res_1.getSuccessRes)({});
    }
}
exports.BaseService = BaseService;
//# sourceMappingURL=base.service.js.map