# AdventureWorks Client

An Angular 21 frontend application that displays AdventureWorks product information using an ASP.NET Core Web API hosted on Microsoft Azure.

The application is deployed using **Azure Static Web Apps**, with automated CI/CD through **GitHub Actions**.

## Live Application

**Frontend:** [AdventureWorks Products](https://brave-island-038de3b00.3.azurestaticapps.net)

**Backend API:** [Products API](https://adventureworks-api-unique-bueaabesd3e7euhc.centralindia-01.azurewebsites.net/api/products)

## Project Overview

AdventureWorks Client is a web application built with Angular that retrieves and displays product information from the AdventureWorks database.

The frontend communicates with an ASP.NET Core Web API, which retrieves product data from Azure SQL Database using Entity Framework Core.

### Application Features

- Retrieve product information through REST API.
- Display product records in a tabular format.
- Show total product count.
- Display product ID, name, product number, color, and list price.
- Integrate with an ASP.NET Core Web API hosted on Azure.
- Automated deployment through GitHub Actions.

## Technology Stack

| Category | Technology |
|---|---|
| Frontend | Angular 21 |
| Language | TypeScript |
| Backend | ASP.NET Core Web API (.NET 10) |
| Database | Azure SQL Database |
| ORM | Entity Framework Core |
| Hosting | Azure Static Web Apps |
| Backend Hosting | Azure App Service |
| Source Control | Git and GitHub |
| CI/CD | GitHub Actions |

## Project Structure

```text
AdventureWorks.Client/
│
├── .github/
│   └── workflows/
│       └── azure-static-web-apps-*.yml
│
├── public/
│
├── src/
│   └── app/
│       ├── components/
│       │   └── products/
│       ├── models/
│       │   └── product.ts
│       ├── services/
│       │   └── product.ts
│       ├── app.config.ts
│       ├── app.routes.ts
│       ├── app.ts
│       └── app.html
│
├── angular.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Prerequisites

Before running the project locally, install:

- [Node.js](https://nodejs.org/)
- [Angular CLI](https://angular.dev/tools/cli)
- [Git](https://git-scm.com/)
- Visual Studio Code or another code editor

Recommended development environment:

- Node.js 22.12.0
- Angular CLI 21.2.31

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/devskillstutorials/AdventureWorks.Client.git
```

### 2. Navigate to the Project Directory

```bash
cd AdventureWorks.Client
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
ng serve -o
```

Open your browser:

```text
http://localhost:4200/
```

The application automatically reloads whenever you modify the source files.

## API Configuration

The application communicates with the deployed ASP.NET Core Web API.

**API Endpoint:**

```text
https://adventureworks-api-unique-bueaabesd3e7euhc.centralindia-01.azurewebsites.net/api/products
```

The API retrieves product information from Azure SQL Database.

The API URL is configured in:

```text
src/app/services/product.ts
```

For applications with multiple environments, you can manage different API URLs using Angular environment configurations.

## Building the Application

To create a production build:

```bash
ng build
```

Angular generates the optimized production build in the `dist/` directory.

For this project, the Azure Static Web Apps deployment output directory is:

```text
dist/AdventureWorks.Client/browser
```

## Running Unit Tests

Execute unit tests using the configured Vitest test runner:

```bash
ng test
```

## Code Scaffolding

Generate a new Angular component:

```bash
ng generate component component-name
```

For available Angular schematics:

```bash
ng generate --help
```

## Azure Deployment

The Angular application is hosted on **Azure Static Web Apps (Free Plan)**.

### Deployment Architecture

```text
Developer
    |
    | Git Push
    v
GitHub Repository
    |
    v
GitHub Actions
    |
    | Build Angular Application
    v
Angular Production Build
    |
    v
Azure Static Web Apps
    |
    | HTTPS API Request
    v
ASP.NET Core Web API
    |
    v
Azure App Service
    |
    v
Azure SQL Database
```

### Automated CI/CD

GitHub Actions automatically builds and deploys the Angular application whenever changes are pushed to the `main` branch.

Deployment configuration:

| Setting | Value |
|---|---|
| Hosting | Azure Static Web Apps |
| Build Preset | Angular |
| Repository | devskillstutorials/AdventureWorks.Client |
| Branch | main |
| App Location | / |
| API Location | Empty |
| Output Location | dist/AdventureWorks.Client/browser |
| Deployment Workflow | GitHub Actions |

The deployment workflow uses the following GitHub repository secret:

```text
AZURE_STATIC_WEB_APPS_API_TOKEN
```

The deployment token is stored securely in GitHub Actions Secrets and is never committed to the repository.

### Deploy Future Changes

After modifying the Angular application, run:

```bash
git add .
git commit -m "Update Angular application"
git push origin main
```

GitHub Actions automatically triggers the build and deployment process.

Monitor deployment progress from the **Actions** tab in the GitHub repository.

## Repository

GitHub: [AdventureWorks.Client](https://github.com/devskillstutorials/AdventureWorks.Client)

## Additional Resources

- [Angular Documentation](https://angular.dev/)
- [Angular CLI Documentation](https://angular.dev/tools/cli)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Azure Static Web Apps Documentation](https://learn.microsoft.com/azure/static-web-apps/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

---

**Built with Angular | Deployed on Microsoft Azure**

