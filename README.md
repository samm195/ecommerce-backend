E-commerce REST API

Description

This project is a backend REST API for an e-commerce application, developed as part of the ING3 Web Development project.

It allows users to be created and retrieved, and provides product management operations such as creating, retrieving, updating, and deleting products.

The application is built using NestJS, MongoDB, and Mongoose.

Technologies Used


- Node.js – JavaScript runtime environment.

- NestJS – Backend framework.

- TypeScript – Programming language.

- MongoDB Atlas – Database.

- Mongoose – MongoDB object modeling.

- class-validator – Request data validation.

- Swagger – API documentation and testing.

- Postman – API testing.


Project Structure

The project is organized into two main modules:

Users Module: Handles user creation and retrieval.

Products Module: Handles product creation, retrieval, updating, and deletion.

Each module contains its own controller, service, schema, and DTOs.

Installation and Setup
1. Clone the repository.

bash:

git clone (repository-url)

cd ecommerce-backend

2. Install dependencies.

bash:

npm install --legacy-peer-deps

3. Configure environment variables

Create a .env file in the root directory of the project.

Add the following variables:

env:

PORT=2000

MONGODB_URI=your_mongodb_connection_string


Replace your_mongodb_connection_string with your MongoDB connection URI.

Important: The .env file contains private configuration information and must not be pushed to GitHub.

4. Run the application

Start the application in development mode:

bash:

npm run start:dev


The API will be available at:

http://localhost:2000

API Endpoints

Users


Method | Endpoint  | Description

-------------------------------------------

POST	 | /users    |	Create a new user

GET    | /users    |	Retrieve all users

GET    | /users/:id|	Retrieve a user by ID


User fields:


- name: User's name.

- email: User's email address (unique).


Products


Method | Endpoint      | Description

-------------------------------------------------

POST   | /products     | Create a new product

GET	   | /products     | Retrieve all products

GET	   | /products/:id | Retrieve a product by ID

PUT	   | /products/:id | Update a product

DELETE | /products/:id | Delete a product


Product fields:


- name: Product name.

- description: Product description.

- price: Product price.

- stock: Available quantity.

- category: Product category.

- API Documentation with Swagger

Swagger is integrated into the application to provide interactive API documentation.

After starting the application, access the Swagger interface at:

http://localhost:2000/api

From this interface, you can:


- View all available endpoints.

- Check request parameters and body formats.

- View DTO properties and examples.

- Execute API requests using the Try it out feature.

- Inspect API responses.

- API Testing

The API endpoints are tested using Postman.

The tests cover user creation and retrieval, as well as the complete product CRUD operations.

Project Features:


- Separate Users and Products modules.

- MongoDB database integration using Mongoose.

- DTO-based request validation.

- Unique email constraint for users.

- Product CRUD operations.

- Error handling for resources that cannot be found.

- Interactive Swagger documentation.




ING3 – Web Development Project.

Developed collaboratively by:
- Yomn SHILI ([GitHub](https://github.com/pellorin23))
- Maysam ABDELLI ([GitHub](https://github.com/samm195))

Academic Year: 2026–2027