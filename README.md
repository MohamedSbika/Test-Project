# Testing Best Practices: Fullstack Learning Project

This project is a minimal but professional monorepo designed to teach backend developers how to implement **Unit** and **Integration** tests using NestJS, while providing a simple Next.js frontend to interact with the API.

## 🏗 Project Structure

- **/backend**: NestJS API with SQLite database, featuring User management.
- **/frontend**: Next.js (App Router) interface for creating and listing users.
- **/docker**: Docker configuration files.
- **docker-compose.yml**: Orchestrates the entire stack (Backend, Frontend, SonarQube).

## 📊 Proof of Quality (Detailed Analysis)

### 🩺 SonarQube Dashboard
![SonarQube Dashboard](./docs/images/sonarqube_dashboard.png)
*Analysis of our SonarQube metrics:*
- **Security & Reliability (Grade A)**: Zero open issues. The codebase follows secure patterns and core logic is reliable.
- **Maintainability (Grade A)**: Only 3 minor "Code Smells" (likely boilerplate related), indicating very clean and readable code.
- **Coverage (82.5%)**: We have achieved a high level of testing, significantly higher than the industry-standard minimum of 80%.
- **Duplications (0.0%)**: No code duplication detected, proving a strictly followed DRY (Don't Repeat Yourself) principle.

### 🧪 Unit & Integration Test Coverage
![Test Coverage](./docs/images/coverage_report.png)
*Breakdown of the coverage report:*
- **Core Domain (`src/users`)**: **100% Statement Coverage**. Every line of our user service, controller, and entity is executed during tests.
- **API Contracts (`src/users/dto`)**: **100% Coverage**. All decorators and validation rules for our DTOs are verified.
- **Edge Case Coverage**: 73.8% Branch coverage confirms that most conditional logic (if/else) and error cases are thoroughly tested.

### 🏁 Terminal Test Execution
![Terminal Tests](./docs/images/terminal_tests.png)
*Verification of the test suites:*
- **11 Passed Tests**: A perfect score across 3 different test suites.
- **Performance**: All tests (Unit + Integration) run in just **~2 seconds**. This speed is achieved by using an in-memory SQLite database for integration tests, allowing for rapid development cycles.
- **Full Spectrum**: The output confirms that `app.controller`, `user.service` (Unit), and `user.integration-spec` (Integration) are all functioning correctly.

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- Docker & Docker Compose

### Running Locally (Development)

1. **Start Backend:**
   ```bash
   cd backend
   npm install
   npm run start:dev
   ```

2. **Start Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Running with Docker

Run the entire stack (including SonarQube):
```bash
docker-compose up --build
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:3001](http://localhost:3001)
- SonarQube: [http://localhost:9000](http://localhost:9000)

---

## 🧪 Testing Best Practices

### 1. Unit Tests (`*.spec.ts`)
**Location:** Located alongside the source code (e.g., `src/users/user.service.spec.ts`).
- **Goal:** Test a single class/function in isolation.
- **Approach:** Mock all external dependencies (Repositories, Services).
- **Why?** Extremely fast and ensures individual logic blocks work correctly.

Run unit tests:
```bash
cd backend
npm run test
```

### 2. Integration Tests (`*.integration-spec.ts`)
**Location:** Located in the `test/` folder.
- **Goal:** Test the interaction between multiple components (Controller -> Service -> Repository).
- **Approach:** Start the full NestJS application and use `supertest` to make HTTP requests against a real database (SQLite).
- **Why?** Ensures that validation, error handling, and database operations work together as expected.

Run integration tests:
```bash
cd backend
npm run test:e2e
```

### 📊 Code Coverage
To generate a coverage report (required for SonarQube):
```bash
cd backend
npm run test:cov
```
This will create a `coverage/` folder.

---

## 🔍 SonarQube Integration

SonarQube is used to analyze code quality, security vulnerabilities, and test coverage.

1. Start SonarQube: `docker-compose up sonarqube`
2. Access it at `http://localhost:9000` (Default: admin/admin)
3. Create a project and follow the instructions to run the sonar-scanner.
4. The project is already configured with `sonar-project.properties` in the backend.

---

## 📚 What a Backend Developer Should Learn

1. **Dependency Injection & Mocking:** How to use `@nestjs/testing` to mock repositories.
2. **DTO Validation:** Using `class-validator` to enforce API contracts.
3. **HTTP Testing:** Using `supertest` to verify status codes and response bodies.
4. **Environment Consistency:** Using Docker to ensure the app runs the same everywhere.
5. **Code Quality:** Using SonarQube to identify "Code Smells" and maintain high coverage.
