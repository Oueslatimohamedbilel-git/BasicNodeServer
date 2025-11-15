# Basic Node.js + Firebase Server Template

A reusable Node.js server template with Express and Firebase Firestore, featuring a clean CRUD architecture.

## Project Structure

```
BasicNodeServer/
├── config/
│   └── firebase.js          # Firebase Admin initialization
├── controllers/
│   ├── BaseController.js    # Base CRUD controller (reusable)
│   └── UserController.js    # Example: User controller
├── routes/
│   ├── BaseRoute.js         # Base CRUD routes (reusable)
│   └── userRoutes.js        # Example: User routes
├── services/
│   ├── BaseService.js       # Base CRUD service for Firestore (reusable)
│   └── UserService.js       # Example: User service
├── server.js                # Express server setup
└── package.json
```

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Firebase:**
   Create a `.env` file with one of these options:

   **Option 1: Service Account JSON as string (recommended)**
   ```env
   Port=3000
   FIREBASE_SERVICE_ACCOUNT={"type":"service_account","project_id":"your-project-id",...}
   ```

   **Option 2: Service Account file path**
   ```env
   Port=3000
   FIREBASE_SERVICE_ACCOUNT_PATH=./path/to/serviceAccountKey.json
   ```

   **Option 3: Default credentials (for emulator/GCP)**
   ```env
   Port=3000
   ```

3. **Run the server:**
   ```bash
   npm start
   ```

## How to Create a New Entity (CRUD)

To add a new entity (e.g., "products"), follow this pattern:

### 1. Create Service
```javascript
// services/ProductService.js
import { BaseService } from "./BaseService.js";
export const ProductService = BaseService("products");
```

### 2. Create Controller
```javascript
// controllers/ProductController.js
import { BaseController } from "./BaseController.js";
import { ProductService } from "../services/ProductService.js";
export const ProductController = BaseController(ProductService);
```

### 3. Create Routes
```javascript
// routes/productRoutes.js
import { BaseRoutes } from "./BaseRoute.js";
import { ProductController } from "../controllers/ProductController.js";
export default BaseRoutes(ProductController);
```

### 4. Register Routes in server.js
```javascript
import productRoutes from './routes/productRoutes.js';
app.use('/api/products', productRoutes);
```

That's it! You now have full CRUD operations:
- `POST /api/products` - Create
- `GET /api/products` - Get all
- `GET /api/products/:id` - Get one
- `PUT /api/products/:id` - Update
- `DELETE /api/products/:id` - Delete

## API Endpoints (Example: Users)

- `GET /health` - Health check
- `POST /api/users` - Create a user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Example Usage

### Create a user:
```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

### Get all users:
```bash
curl http://localhost:3000/api/users
```

### Get user by ID:
```bash
curl http://localhost:3000/api/users/{id}
```

### Update user:
```bash
curl -X PUT http://localhost:3000/api/users/{id} \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe"}'
```

### Delete user:
```bash
curl -X DELETE http://localhost:3000/api/users/{id}
```

## Customization

You can extend the base classes by creating custom services/controllers:

```javascript
// services/CustomService.js
import { BaseService } from "./BaseService.js";

const baseService = BaseService("custom");

export const CustomService = {
    ...baseService,
    // Add custom methods
    async findByEmail(email) {
        const snapshot = await baseService.collection
            .where("email", "==", email)
            .get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    }
};
```

