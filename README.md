# DevPilot — AI-Powered Codebase Assistant

<p align="center">
  <strong>Understand your codebase. Ask questions. Build faster.</strong>
</p>

<p align="center">
  An intelligent developer assistant that connects to your GitHub repositories, understands your source code through Retrieval-Augmented Generation (RAG), and helps you explore your projects using natural language.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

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
- Generate vector embeddings using Ollama.
- Store embeddings in PostgreSQL with PGVector.
- Track indexing status and progress.

### 3. RAG-Powered Codebase Chat

DevPilot uses Retrieval-Augmented Generation (RAG) to provide answers based on the actual contents of a connected repository.

The workflow:

1. Developer submits a question.
2. The question is converted into an embedding.
3. Relevant code chunks are retrieved using vector similarity.
4. Retrieved context is provided to the language model.
5. The model generates a context-aware response.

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
    G --> H[Ollama Embeddings]

    H --> I[PostgreSQL + PGVector]

    A --> J[Repository Chat]
    J --> C
    C --> K[Semantic Search]
    K --> I
    I --> L[Relevant Code Context]
    L --> M[Groq LLM]
    M --> N[AI Response with File Citations]
    N --> B
```

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS, UI components |
| Backend | Java, Spring Boot |
| Authentication | GitHub OAuth 2.0 |
| LLM Provider | Groq API |
| Chat Model | GPT-OSS-20B |
| Embedding Model | Ollama — nomic-embed-text |
| Database | PostgreSQL |
| Vector Search | PGVector |
| Containerization | Docker, Docker Compose |
| Version Control | Git, GitHub |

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

Ollama generates vector representations of the code chunks using `nomic-embed-text`.

**Step 5 — Vector Storage**

The generated embeddings are stored in PostgreSQL using PGVector.

**Step 6 — Semantic Retrieval**

When a developer asks a question, DevPilot searches for semantically relevant code chunks.

**Step 7 — Contextual Answer Generation**

The retrieved code context is sent to Groq's language model, which generates a response grounded in the repository.

**Step 8 — Source Attribution**

Relevant file references are attached to the response so developers can inspect the supporting implementation.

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
- [Ollama](https://ollama.com/)
- [Git](https://git-scm.com/)

You will also need:

- A GitHub OAuth application.
- A Groq API key.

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

### 3. Configure Ollama

Start Ollama and download the embedding model:

```bash
ollama pull nomic-embed-text
```

Make sure Ollama is running and accessible at:

```text
http://localhost:11434
```

### 4. Configure environment variables

Create the required environment variables before starting the backend.

Example for Windows PowerShell:

```powershell
$env:DB_URL="jdbc:postgresql://localhost:5433/devpilot"
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="YOUR_DB_PASSWORD"

$env:GROQ_API_KEY="YOUR_GROQ_API_KEY"

$env:GITHUB_CLIENT_ID="YOUR_GITHUB_CLIENT_ID"
$env:GITHUB_CLIENT_SECRET="YOUR_GITHUB_CLIENT_SECRET"

$env:TOKEN_ENCRYPTOR_PASSWORD="YOUR_ENCRYPTION_PASSWORD"
$env:TOKEN_ENCRYPTOR_SALT="YOUR_ENCRYPTION_SALT"
```

Configure the GitHub OAuth callback URL according to your backend's OAuth configuration.

**Security:** Never commit API keys, OAuth secrets, database passwords, or encryption credentials to GitHub.

### 5. Run the backend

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

### 6. Run the frontend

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
| `GROQ_API_KEY` | Groq API authentication key |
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
- **Source Attribution:** Connects generated explanations to supporting repository files.
- **OAuth 2.0:** Provides GitHub-based authentication.
- **REST APIs:** Connects the frontend and backend.
- **Database Integration:** Uses PostgreSQL for persistent storage.
- **Containerization:** Uses Docker to simplify infrastructure setup.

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
- [ ] Production deployment and monitoring.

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
