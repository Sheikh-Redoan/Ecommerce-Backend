# 🚀 E-commerce Backend 🚀

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js">
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT">
  <img src="https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white" alt="Cloudinary">
</p>

A robust, scalable, and feature-rich e-commerce backend built with **Node.js**, **Express**, and **MongoDB**. This platform provides a solid foundation for modern online stores with comprehensive product management, secure authentication, and seamless third-party integrations.

---

## ✨ Features

- **🔐 Secure Authentication**: JWT-based authentication with email verification
- **👥 Role-Based Access Control**: Multi-level roles (user, seller, admin, editor)
- **📦 Product Management**: Full CRUD operations with image uploads to Cloudinary
- **🗂️ Category System**: Dynamic categories and sub-categories
- **📈 Inventory Management**: Advanced stock tracking with variations
- **📤 File Upload**: Multer integration for seamless file handling
- **✉️ Email Services**: Nodemailer-powered transactional emails
- **🛡️ Security**: Password hashing with bcrypt, CORS protection

---

## 🏗️ System Architecture

```mermaid
graph TD
    subgraph "Client Layer"
        A[Web Client]
        B[Mobile App]
    end

    subgraph "API Layer"
        C[Express Server]
        D[Authentication]
        E[Rate Limiting]
    end

    subgraph "Business Layer"
        F[Controllers]
        G[Services]
        H[Models]
    end

    subgraph "Data Layer"
        I[MongoDB Database]
    end

    subgraph "External Services"
        J[Cloudinary]
        K[Email Service]
    end

    A --> C
    B --> C
    C --> D
    C --> E
    D --> F
    F --> G
    G --> H
    H --> I
    G --> J
    G --> K
```

---

## 📁 Project Structure

```
e-commerce-backend/
├── src/
│   ├── controllers/     # Route controllers
│   ├── middlewares/     # Custom middleware
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── utils/           # Helper functions
│   ├── app.js           # Express app configuration
│   └── server.js        # Server entry point
├── .env                 # Environment variables
├── .env.example         # Environment template
├── package.json
└── README.md
```

---

## 🛠️ Technology Stack

| Layer | Technology |
|-------|------------|
| **Runtime** | Node.js |
| **Framework** | Express.js |
| **Database** | MongoDB with Mongoose |
| **Authentication** | JWT, bcrypt |
| **File Storage** | Cloudinary, Multer |
| **Email** | Nodemailer |
| **Code Quality** | ESLint, Prettier |

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB instance
- Cloudinary account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/e-commerce-backend.git
   cd e-commerce-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your configuration:
   ```env
   PORT=5000
   DATABASE_URL=mongodb://localhost:27017/ecommerce
   ACCESS_TOKEN_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

---

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/v1/user/registration` | User registration | No |
| `GET` | `/api/v1/user/:link` | Email verification | No |
| `POST` | `/api/v1/user/login` | User login | No |
| `POST` | `/api/v1/user/update` | Update profile | Yes |
| `POST` | `/api/v1/user/logout` | User logout | Yes |

### Category Management

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/v1/categorise/create` | Create category | Yes (Admin) |
| `GET` | `/api/v1/categorise` | Get all categories | No |

### Product Management

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/v1/product/create` | Create product | Yes (Seller/Admin) |
| `GET` | `/api/v1/product` | Get products (paginated) | No |
| `DELETE` | `/api/v1/product/delete/:id` | Delete product | Yes (Seller/Admin) |

### Inventory Management

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| `POST` | `/api/v1/inventory/create` | Create inventory | Yes (Seller/Admin) |
| `GET` | `/api/v1/inventory` | Get all inventory | Yes |
| `GET` | `/api/v1/inventory/single/:id` | Get single inventory | Yes |
| `PUT` | `/api/v1/inventory/update/:id` | Update inventory | Yes (Seller/Admin) |
| `DELETE` | `/api/v1/inventory/delete/:id` | Delete inventory | Yes (Seller/Admin) |

---

## 🔧 Development

### Running Tests
```bash
npm test
```

### Code Formatting
```bash
npm run format
```

### Linting
```bash
npm run lint
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure your code follows our style guidelines and includes appropriate tests.

---

## 📄 License

This project is licensed under the ISC License. See the [LICENSE](LICENSE) file for details.

---

## 📞 Support

For support and questions:
- Create an [issue](https://github.com/your-username/e-commerce-backend/issues)
- Email: your-email@example.com

---

<div align="center">

**⭐ Don't forget to star this repository if you find it helpful!**

</div>
