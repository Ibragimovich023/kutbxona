import { Repository } from 'typeorm';
import { IFindOptions, IResponsePagination, ISuccess } from '../response/succes.interface';
export declare class BaseService<CreateDto, UpdateDto, Entity> {
    private readonly repository;
    constructor(repository: Repository<any>);
    get getRepository(): Repository<any>;
    create(dto: CreateDto): Promise<ISuccess>;
    findAll(options?: IFindOptions<Entity>): Promise<ISuccess>;
    findAllWithPagination(options?: IFindOptions<Entity>): Promise<IResponsePagination>;
    findOneBy(options: IFindOptions<Entity>): Promise<ISuccess>;
    findOneById(id: number, options?: IFindOptions<Entity>): Promise<ISuccess>;
    update(id: number, dto: UpdateDto): Promise<ISuccess>;
    delete(id: number): Promise<ISuccess>;
}
