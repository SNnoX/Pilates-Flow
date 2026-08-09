# 🧘‍♂️ Pilates Flow

Aplicativo de exercícios e treinos personalizados, desenvolvido com foco em experiência do usuário (UX/UI) e interface mobile-first. O app permite que o usuário se cadastre, acompanhe diferentes níveis de treinamento, siga jornadas de exercícios e monitore seu progresso ao longo do tempo.

## ✨ Funcionalidades

- Cadastro e login de usuários
- Onboarding para novos usuários
- Perfil de usuário personalizável
- Diferentes níveis de treinamento
- Jornadas de exercícios estruturadas
- Acompanhamento de progresso
- Armazenamento de dados em banco de dados

## 🚀 Tecnologias utilizadas

**Back-end**
- Node.js
- Express
- MySQL

**Front-end**
- React
- HTML
- CSS
- JavaScript

**Ferramentas**
- Git / GitHub

## 📁 Estrutura do projeto

```
pilates-flow/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   └── config/
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

> Ajuste esta estrutura de acordo com a organização real das pastas do seu projeto.

## ⚙️ Como rodar o projeto localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado
- [MySQL](https://www.mysql.com/) instalado e rodando localmente

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/pilates-flow.git
cd pilates-flow
```

### 2. Configure o back-end
```bash
cd backend
npm install
```

Crie um arquivo `.env` na pasta `backend` com base no `.env.example`:
```
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=pilates_flow
PORT=3001
```

Inicie o servidor:
```bash
npm start
```

### 3. Configure o front-end
Em outro terminal:
```bash
cd frontend
npm install
npm start
```

O front-end estará disponível em `http://localhost:3000` e o back-end em `http://localhost:3001`.

## 📸 Screenshots

> Adicione aqui prints das telas de login, onboarding, perfil e treinos assim que possível — isso ajuda muito recrutadores a entenderem o projeto rapidamente.

## 👨‍💻 Autor

**João Vitor Barreto Ferreira da Silva**
Estudante de Ciência da Computação
📧 joaovitorb0440@gmail.com
