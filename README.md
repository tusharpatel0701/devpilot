# DevPilot — AI-Powered Codebase Assistant

<p align="center">
  <strong>Understand your codebase. Ask questions. Build faster.</strong>
</p>

<p align="center">
  An intelligent developer assistant that connects to your GitHub repositories, understands your source code through Retrieval-Augmented Generation (RAG), and helps you explore your projects using natural language.
</p>

<p align="center">
  <a href="https://devpilot-bice.vercel.app/">
    <img src="https://img.shields.io/badge/Live_Demo-Visit_DevPilot-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  <a href="https://github.com/tusharpatel0701/devpilot">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
  <img src="https://img.shields.io/badge/Google_Gemini-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Google Gemini" />
</p>

---

## Live Demo

**Try DevPilot:** https://devpilot-bice.vercel.app/

DevPilot is deployed with a separately hosted frontend, backend, and PostgreSQL database.

| Component | Deployment Platform | URL |
|---|---|---|
| Frontend | Vercel | https://devpilot-bice.vercel.app/ |
| Backend API | Render | https://devpilot-backend-kymc.onrender.com |
| Database | Supabase | PostgreSQL + PGVector |

**Deployment Architecture:**
- Next.js frontend hosted on Vercel.
- Spring Boot backend deployed on Render.
- Supabase PostgreSQL used for persistent application data and vector storage.
- Google Gemini API powers AI responses and embedding generation.

> Note: The backend uses Render's free hosting tier, which may experience cold starts after periods of inactivity.

---

## Overview

**DevPilot** is an AI-powered developer assistant designed to make working with large codebases easier.

Developers often spend significant time navigating unfamiliar repositories, understanding existing implementations, finding dependencies, and debugging code.

DevPilot addresses this problem by connecting directly to GitHub repositories, indexing their source code, and using semantic search to retrieve relevant code context before generating AI responses.

Instead of asking an AI model generic programming questions, developers can ask questions about their **actual projects and source code**.

### Why DevPilot?

- Understand unfamiliar repositories without manually reading every file.
- Ask natural-language questions about your codebase.
- Retrieve relevant source code using semantic search.
- Get context-aware AI-generated answers.
- Connect and manage GitHub repositories from one dashboard.

---

## Key Features

### 1. GitHub Integration

- Authenticate using GitHub OAuth 2.0.
- Connect your GitHub account.
- Fetch and synchronize your repositories.
- Access repository metadata and source files.

### 2. Intelligent Repository Indexing

- Fetch repository file structures.
- Filter files before processing.
- Split source code into manageable chunks.
- Generate vector embeddings using Google's Gemini Embedding API.
- Store embeddings in PostgreSQL with PGVector.
- Track indexing status and progress.

### 3. RAG-Powered Codebase Chat

DevPilot uses Retrieval-Augmented Generation (RAG) to provide answers based on the actual contents of a connected repository.

The workflow:

1. Developer submits a question.
2. The question is converted into an embedding using Gemini.
3. Relevant code chunks are retrieved using vector similarity.
4. Retrieved context is provided to Gemini.
5. Gemini generates a context-aware response.

### 4. File-Level Code Citations

DevPilot can provide source-level references alongside AI-generated answers, helping developers verify where information comes from.

- Identify the repository files used to generate an answer.
- Reference relevant source-code locations.
- Navigate from an AI explanation to its supporting code.
- Verify AI-generated responses against the original implementation.

This makes repository conversations more transparent, traceable, and useful for understanding unfamiliar codebases.

### 5. AI-Powered Developer Assistance

- Ask questions about repository implementation.
- Understand functions, classes, and project structure.
- Explore how different components interact.
- Get explanations grounded in retrieved source code.

### 6. Developer Dashboard

- View connected repositories.
- Monitor indexing status.
- Track files processed and chunks generated.
- Manage repository-related activities.

---

## System Architecture

```mermaid
flowchart TD
    A[Developer] --> B[Next.js Frontend]
    B --> C[Spring Boot Backend]

    C --> D[GitHub OAuth]
    D --> E[GitHub API]

    C --> F[Repository Indexing Service]
    F --> E
    F --> G[Code Chunking]
    G --> H[Gemini Embeddings]

    H --> I[Supabase PostgreSQL + PGVector]

    A --> J[Repository Chat]
    J --> C
    C --> K[Semantic Search]
    K --> I
    I --> L[Relevant Code Context]
    L --> M[Gemini LLM]
    M --> N[AI Response with File Citations]
    N --> B
```

### Deployment Architecture

```mermaid
flowchart TD
    A[User Browser] --> B[Vercel]
    B --> C[Next.js Frontend]

    C --> D[Render]
    D --> E[Spring Boot Backend]

    E --> F[Supabase PostgreSQL]
    E --> G[Google Gemini API]
    E --> H[GitHub API]
```

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS, UI components |
| Backend | Java, Spring Boot |
| Authentication | GitHub OAuth 2.0 |
| AI Provider | Google Gemini API |
| Chat Model | Gemini 2.5 Flash |
| Embedding Model | Gemini Embedding 001 |
| Embedding Dimensions | 768 |
| Database | PostgreSQL |
| Vector Search | PGVector |
| Containerization | Docker, Docker Compose |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Database Hosting | Supabase |
| Version Control | Git, GitHub |

---

## Repository Indexing Workflow

DevPilot implements an asynchronous repository indexing pipeline that transforms GitHub source code into searchable vector embeddings.

The indexing process is designed to return an immediate response to the frontend while the actual repository processing continues in the background.

### Indexing Architecture

![DevPilot Indexing Flow](https://github.com/tusharpatel0701/devpilot/blob/main/DevPilot%20Indexing%20Flow%20Infographic.png)

### How the Indexing Pipeline Works

The indexing workflow is divided into multiple phases:

**1. Indexing Trigger — API Layer**

- The user clicks the Index button from the dashboard.
- The frontend sends a `POST /api/repos/{id}/index` request.
- `RepoController` receives the request and invokes the indexing service.

**2. Phase A — Synchronous Initialization**

The `startIndexing(repoId, userId)` method:

- Validates repository ownership.
- Checks whether the repository is already being indexed.
- Changes the indexing status to `INDEXING`.
- Resets indexing counters.
- Persists the initial state in PostgreSQL.
- Returns the response immediately to the frontend.

**3. Phase B — Asynchronous Processing**

The indexing operation runs in the background using Spring's `@Async` execution mechanism.

The background process:

- Decrypts the stored GitHub access token.
- Deletes previously stored vectors for the repository.
- Fetches the repository file tree using the GitHub API.
- Identifies eligible files using file filtering rules.
- Updates indexing progress.

**4. File Filtering and Chunking**

Repository files are filtered to exclude unnecessary content, such as:

- `node_modules`
- Lock files
- Binary files
- Large or unsupported files

Eligible source files are fetched and divided into smaller chunks using the `CodeChunker`.

**5. Embedding Generation and Vector Storage**

- Code chunks are collected into batches.
- Google's Gemini Embedding API generates embeddings using `gemini-embedding-001`.
- Embeddings are generated with 768 dimensions.
- Generated vectors are stored in PostgreSQL using PGVector.
- Progress counters are periodically updated.
- GitHub API requests are rate-limited to avoid excessive requests.

**6. Completion and Error Handling**

Once processing finishes:

- Any remaining embedding batch is flushed.
- The repository status changes to `READY`.
- The indexing timestamp is updated.

If a fatal error occurs, the repository status changes to `FAILED`, and the error message is recorded.

Individual file-fetch errors can be logged and skipped so that processing can continue.

**7. Frontend Progress Polling**

The frontend periodically requests:

```http
GET /api/repos/{id}/status
```

It displays the latest indexing information, including:

- Files discovered.
- Files processed.
- Number of generated chunks.
- Current indexing status.

When indexing reaches `READY`, the repository's chat functionality becomes available.

### Indexing Lifecycle

```text
PENDING
   |
   v
INDEXING
   |
   +-----------> FAILED
   |
   v
READY
```

### Key Engineering Concepts

| Concept | Implementation |
|---|---|
| Background processing | Spring `@Async` |
| Repository access | GitHub API |
| File processing | Custom file filtering |
| Code segmentation | CodeChunker |
| Embedding generation | Gemini Embedding API |
| Embedding model | gemini-embedding-001 |
| Vector storage | PostgreSQL + PGVector |
| Progress tracking | PostgreSQL status updates |
| Frontend updates | Periodic REST API polling |
| Error handling | Failed status and error recording |

**Design principle:** Separate synchronous request initialization from asynchronous repository processing to keep the API responsive while large repositories are indexed.

---

## How RAG Works in DevPilot

DevPilot uses a repository-aware RAG pipeline.

**Step 1 — Repository Connection**

A developer authenticates with GitHub and selects a repository.

**Step 2 — File Extraction**

The backend retrieves the repository's file tree and fetches eligible source files.

**Step 3 — Chunking**

Large source files are divided into smaller chunks to make retrieval more effective.

**Step 4 — Embedding Generation**

Gemini Embedding API generates vector representations of the code chunks using `gemini-embedding-001`.

**Step 5 — Vector Storage**

The generated embeddings are stored in PostgreSQL using PGVector with 768 dimensions.

**Step 6 — Semantic Retrieval**

When a developer asks a question, DevPilot converts the query into an embedding and searches for semantically relevant code chunks using vector similarity.

**Step 7 — Contextual Answer Generation**

The retrieved code context is sent to Google's Gemini 2.5 Flash model, which generates a response grounded in the repository.

**Step 8 — Source Attribution**

Relevant file references are attached to the response so developers can inspect the supporting implementation.

---

## Deployment and Infrastructure

DevPilot is deployed using separate hosting services for the frontend, backend, and database.

### Frontend — Vercel

- Next.js application deployed on Vercel.
- Production frontend URL: https://devpilot-bice.vercel.app/
- Environment variables configured through Vercel project settings.

### Backend — Render

- Spring Boot application deployed on Render using Docker.
- Production backend URL: https://devpilot-backend-kymc.onrender.com
- Database and AI credentials are configured using Render environment variables.

### Database — Supabase

- Hosted PostgreSQL database.
- PGVector extension enabled for vector storage and similarity search.
- Database connection configured through the Supabase connection pooler.
- SSL-enabled database connection.

### Production Environment Variables

**Frontend (Vercel):**

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API URL |
| `NEXT_PUBLIC_API_BASE_URL` | Backend API base URL |

**Backend (Render):**

| Variable | Description |
|---|---|
| `DB_URL` | Supabase PostgreSQL JDBC URL |
| `DB_USERNAME` | PostgreSQL username |
| `DB_PASSWORD` | PostgreSQL password |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth client secret |
| `TOKEN_ENCRYPTOR_PASSWORD` | Token encryption password |
| `TOKEN_ENCRYPTOR_SALT` | Token encryption salt |
| `FRONTEND_URL` | Production frontend URL |
| `CORS_ALLOWED_ORIGINS` | Allowed frontend origin |

All production credentials are configured through hosting platform environment settings and are not committed to the repository.

---

## Project Structure

The following is a high-level representation of the project. Adjust directory names to match your actual repository.

```text
devpilot/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── devPilot/
│   │       │       └── backend/
│   │       │           ├── config/
│   │       │           ├── controller/
│   │       │           ├── service/
│   │       │           ├── repository/
│   │       │           ├── entity/
│   │       │           └── dto/
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   └── pom.xml
│
├── client/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── public/
│   └── package.json
│
├── docker/
│   └── postgres/
│       └── init-extensions.sql
│
├── docker-compose.yml
└── README.md
```

---

## Getting Started

Follow these instructions to run DevPilot locally.

### Prerequisites

Make sure you have installed:

- [Java JDK](https://www.oracle.com/java/technologies/downloads/)
- [Maven](https://maven.apache.org/)
- [Node.js](https://nodejs.org/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

You will also need:

- A GitHub OAuth application.
- A Google Gemini API key.

### 1. Clone the repository

```bash
git clone https://github.com/tusharpatel0701/devpilot.git

cd devpilot
```

### 2. Start PostgreSQL with Docker

Start the PostgreSQL and PGVector services using your Docker Compose configuration:

```bash
docker compose up -d
```

Verify the running containers:

```bash
docker ps
```

### 3. Configure environment variables

Create the required environment variables before starting the backend.

Example for Windows PowerShell:

```powershell
$env:DB_URL="jdbc:postgresql://localhost:5433/devpilot"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="YOUR_DB_PASSWORD"

$env:GEMINI_API_KEY="YOUR_GEMINI_API_KEY"

$env:GITHUB_CLIENT_ID="YOUR_GITHUB_CLIENT_ID"
$env:GITHUB_CLIENT_SECRET="YOUR_GITHUB_CLIENT_SECRET"

$env:TOKEN_ENCRYPTOR_PASSWORD="YOUR_ENCRYPTION_PASSWORD"
$env:TOKEN_ENCRYPTOR_SALT="YOUR_ENCRYPTION_SALT"
```

Configure the GitHub OAuth callback URL according to your backend's OAuth configuration.

You can obtain a Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).

**Security:** Never commit API keys, OAuth secrets, database passwords, or encryption credentials to GitHub.

### 4. Run the backend

Open a terminal:

```powershell
cd backend
```

Run the Spring Boot application:

```powershell
.\mvnw spring-boot:run
```

If Maven is installed globally, you can also use:

```powershell
mvn spring-boot:run
```

### 5. Run the frontend

Open another terminal.

Navigate to the actual frontend directory (shown here as `client`):

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## Environment Configuration

The backend uses environment variables for sensitive configuration.

| Variable | Description |
|---|---|
| `DB_URL` | PostgreSQL JDBC connection URL |
| `DB_USERNAME` | PostgreSQL username |
| `DB_PASSWORD` | PostgreSQL password |
| `GEMINI_API_KEY` | Google Gemini API authentication key |
| `GITHUB_CLIENT_ID` | GitHub OAuth client ID |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth client secret |
| `TOKEN_ENCRYPTOR_PASSWORD` | Token encryption password |
| `TOKEN_ENCRYPTOR_SALT` | Token encryption salt |

Do not upload real credentials to source control.

---

## Engineering Highlights

DevPilot brings together several important software engineering concepts:

- **Retrieval-Augmented Generation:** Combines semantic retrieval with LLM-based generation.
- **Vector Search:** Uses PGVector for similarity-based code retrieval.
- **Code Chunking:** Breaks source files into smaller, searchable units.
- **Gemini Integration:** Uses Gemini 2.5 Flash for contextual AI responses and Gemini Embedding 001 for code embeddings.
- **Source Attribution:** Connects generated explanations to supporting repository files.
- **OAuth 2.0:** Provides GitHub-based authentication.
- **REST APIs:** Connects the frontend and backend.
- **Database Integration:** Uses PostgreSQL for persistent storage.
- **Containerization:** Uses Docker to simplify infrastructure setup.
- **Cloud Deployment:** Deploys the frontend, backend, and database using Vercel, Render, and Supabase.

---

## Future Improvements

Potential enhancements for DevPilot include:

- [ ] Streaming AI responses.
- [ ] Repository-aware code navigation.
- [ ] Multi-repository search.
- [ ] AI-generated code summaries.
- [ ] Automated code review.
- [ ] Pull request analysis.
- [ ] More advanced retrieval and reranking.
- [ ] Production monitoring and performance optimization.

---

## Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes.

```bash
git commit -m "Add: your feature description"
```

4. Push your branch.

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request.

---

## Author

**Tushar Patel**

GitHub: [@tusharpatel0701](https://github.com/tusharpatel0701)

---

<p align="center">
  <strong>DevPilot</strong>
  <br />
  <i>Your codebase, understood by AI.</i>
</p>

<p align="center">
  <a href="https://devpilot-bice.vercel.app/">Live Demo</a> ·
  <a href="https://github.com/tusharpatel0701/devpilot">GitHub Repository</a>
</p>
