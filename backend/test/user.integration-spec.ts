import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { Response } from 'supertest';
import { AppModule } from '../src/app.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User, UserRole } from '../src/users/user.entity';


describe('UserController (Integration)', () => {
    let app: INestApplication;

    beforeAll(async () => {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [
                AppModule,
            ],
        }).compile();

        app = moduleFixture.createNestApplication();

        app.useGlobalPipes(new ValidationPipe({
            whitelist: true,
            transform: true,
        }));

        await app.init();
    });

    afterAll(async () => {
        await app.close();
    });

    describe('POST /users', () => {
        it('should create a new user', () => {
            return request(app.getHttpServer())
                .post('/users')
                .send({
                    email: 'integration@example.com',
                    name: 'Integration User',
                    role: UserRole.USER,
                })
                .expect(201)
                .then((response: Response) => {
                    expect(response.body).toHaveProperty('id');
                    expect(response.body.email).toBe('integration@example.com');
                });
        });

        it('should return 400 if validation fails (invalid email)', () => {
            return request(app.getHttpServer())
                .post('/users')
                .send({
                    email: 'not-an-email',
                    name: 'No Email',
                    role: UserRole.USER,
                })
                .expect(400);
        });

        it('should return 409 if email is duplicate', async () => {
            const userData = {
                email: 'duplicate@example.com',
                name: 'First User',
                role: UserRole.USER,
            };

            // Create first user
            await request(app.getHttpServer()).post('/users').send(userData).expect(201);

            // Try to create again
            return request(app.getHttpServer())
                .post('/users')
                .send(userData)
                .expect(409);
        });
    });

    describe('GET /users', () => {
        it('should return an array of users', () => {
            return request(app.getHttpServer())
                .get('/users')
                .expect(200)
                .then((response: Response) => {
                    expect(Array.isArray(response.body)).toBeTruthy();
                });
        });
    });

    describe('GET /users/:id', () => {
        it('should return 404 for non-existent user', () => {
            return request(app.getHttpServer())
                .get('/users/999')
                .expect(404);
        });
    });
});
