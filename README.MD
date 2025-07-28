# ✂️ HelpDesk - API

![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![Docker](https://img.shields.io/badge/Docker-✅-blue)

**HelpDesk - API** é uma API de criação de serviços, desenvolvida com **Node.js** junto de **TypeScript** e **Express** utilizando princípios da **Clean Architecture** e **SOLID**. A aplicação oferece funções de agendamento de serviços, criação de contas(Cliente, Técnico e Admin), acompanhamento de serviços, técnicos e chamados.

## 📌 Funcionalidades

- Criação de usuários (cliente ou técnico ou admin)
- Autenticação
- Listagem de serviços cadastrados por admins
- Listagem de chamados vinculados a sua conta
- Criação de chamados com serviço e técnico vinculados

---

## 📁 Estrutura do Projeto

```
.
├── app/              
│   └── src/
│       ├── Domain/
│       │   ├── Entities/
|       |   ├── Enums/
│       │   ├── Interfaces/
│       │   └── Repositories/
│       ├── Dto/
│       ├── Infra/
│       │   ├──Providers/
|       |   ├──Http/
|       |      ├──Controllers/
|       |      ├──Middleware/
|       |      └──Routes/ 
│       │   ├──Mappers/
|       |   └──Providers/
|       |       ├──Hash/
|       |       ├──Jwt/
|       ├── Types/
|       ├── Test/       
│       ├── UseCase/
|       |   ├──CallUseCase/
|       |   ├──ServiceUseCase/
|       |   ├──SessionUseCase/
|       |   └──UserUseCase/
│       ├── Utils/
│       ├── app.ts
|       ├── env.ts
|       ├── prisma.ts
│       └── server.ts
```

---

## 🚀 Tecnologias

### Backend

- **Node.js + TypeScript + ExpressJs**
- **Prisma**
- **JWT**
- **Zod**
- **Clean Architecture / SOLID**
- **Bcrypt**
- **Docker**
- **Jest**

---

## 📦 Instalação

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Backend

#### Passos para Instalação

1. **Clone o Repositório**:
   ```bash
   git clone https://github.com/SamuelColaco/HelpDesk-API.git

2. **Ir para o Diretório**
    ```bash
    cd HelpDesk-API
    
3. **Instalar as Dependências**
    ```bash
    npm install

4. **Crie um arquivo .env na raiz do projeto**
    E coloque nele essas variáveis de ambiente

    DATABASE_URL="escreva a url do banco de dados aqui (postgresql://user:password@db:5432/refund)"

    AUTH_SECRET="Escreva seu secret aqui"

5. **Rode o Servidor**
    ```bash
    npm run dev
    'O servidor estará disponível em http://localhost:3333'


## Docker

- **Comando para rodar o docker-compose**
    ```docker
    docker-compose up -d
- **Comando para verificar o container rodando**
    ```docker
    docker ps ou docker-compose ps
- **Comando para parar o container**
    ```docker
    docker-compose down

---

## 🧱 Entidades

### 🧍‍♂️ User

Usuários podem ser clientes ou barbeiros.

Campos obrigatórios:
- `name`: string
- `email`: string (único)
- `passwordHash`: string
- `role`: Enum("client" ou "admin" ou  "employee)

### 🔐 Services

Os serviços disponiveis e seus respectivos preços.

Campos obrigatórios:
- `employeeId`: string(referencia o técnico que faz o serviço)
- `name`: string
- `price`: number 

### 💸 Call

Realiza agendamentos de serviços entre um cliente e um barbeiro

Campos obrigatórios:
- `clientId`: ID do cliente
- `employeeId`: ID do técnico
- `serviceId`: ID do serviço
- `name`: nome do chamado(string)
- `description`: descrição do serviço(string)
- `status`: Enum("pending", "completed" ou "cancelled") 



---

## 📚 Arquitetura (Backend)

- `domain/entities` → Entidades de negócio (ex: `User`)
- `domain/interfaces` → Contratos para serviços e repositórios
- `domain/repositories` → Interfaces para acesso a dados
- `domain/enums` → Enums de contrato com entidades
- `infra/providers` → Serviços como hash e tokens
- `infra/http` → Controllers e rotas estão aqui
- `utils` → Pasta com arquivo de erro personalizado  
- `useCase` → Casos de uso (ex: login, agendamento)

---
