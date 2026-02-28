import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserService } from './user.service';
import { User, UserRole } from './user.entity';
import { ConflictException, NotFoundException } from '@nestjs/common';

/**
 * UNIT TEST: UserService
 * 
 * What is a Unit Test?
 * It tests a single "unit" of code (usually a class or function) in isolation.
 * Any dependencies (like the database repository) are MOCKED.
 * 
 * Why does it exist here?
 * To verify the business logic of the UserService (e.g., duplicate email check)
 * without actually connecting to a real database. This makes tests extremely fast.
 */

describe('UserService', () => {
    let service: UserService;
    let repository: Repository<User>;

    const mockUserRepository = {
        create: jest.fn(),
        save: jest.fn(),
        find: jest.fn(),
        findOne: jest.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                UserService,
                {
                    provide: getRepositoryToken(User),
                    useValue: mockUserRepository,
                },
            ],
        }).compile();

        service = module.get<UserService>(UserService);
        repository = module.get<Repository<User>>(getRepositoryToken(User));
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('create', () => {
        it('should successfully create a user', async () => {
            const dto = { email: 'test@example.com', name: 'Test User', role: UserRole.USER };
            const user = { id: 1, ...dto };

            mockUserRepository.findOne.mockResolvedValue(null); // No existing user
            mockUserRepository.create.mockReturnValue(user);
            mockUserRepository.save.mockResolvedValue(user);

            const result = await service.create(dto);

            expect(result).toEqual(user);
            expect(mockUserRepository.findOne).toHaveBeenCalledWith({ where: { email: dto.email } });
            expect(mockUserRepository.save).toHaveBeenCalled();
        });

        it('should throw ConflictException if email already exists', async () => {
            const dto = { email: 'test@example.com', name: 'Test User', role: UserRole.USER };

            mockUserRepository.findOne.mockResolvedValue({ id: 1, ...dto });

            await expect(service.create(dto)).rejects.toThrow(ConflictException);
        });
    });

    describe('findOne', () => {
        it('should return a user if found', async () => {
            const user = { id: 1, email: 'test@example.com', name: 'Test User', role: UserRole.USER };
            mockUserRepository.findOne.mockResolvedValue(user);

            const result = await service.findOne(1);
            expect(result).toEqual(user);
        });

        it('should throw NotFoundException if user not found', async () => {
            mockUserRepository.findOne.mockResolvedValue(null);

            await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
        });
    });
});
