\# MERN Mini E-commerce Application



\## Overview



This is a full-stack mini e-commerce application built using the MERN stack.

The app allows users to view products, add them to cart, update quantity, and remove items.



---



\## Tech Stack



\### Frontend



\* React (Functional Components)

\* Context API for state management

\* CSS (No UI libraries)

\* React Router



\### Backend



\* Node.js

\* Express.js

\* REST APIs

\* Validation middleware

\* Error handling middleware

\* dotenv



\### DevOps



\* Docker

\* Docker Compose



---



\## Features



\### Product List



\* Fetch products from backend

\* Display image, name, and price

\* Add to Cart



\### Cart



\* View added items

\* Update quantity

\* Remove products

\* Cart count in navbar



---



\## Project Structure



```

ecommerce-assignment

│

├── backend

├── frontend

├── docker-compose.yml

└── README.md

```



---



\## Run Locally



\### Backend



```

cd backend

npm install

npm start

```



Backend runs on:

\[http://localhost:5000](http://localhost:5000)



---



\### Frontend



```

cd frontend

npm install

npm start

```



Frontend runs on:

\[http://localhost:3000](http://localhost:3000)



---



\## Docker Setup



Make sure Docker Desktop is running.



```

docker compose up --build

```



---



\## API Endpoints



GET /products

POST /cart

GET /cart



Example POST body:



```

{

&nbsp; "productId": 1,

&nbsp; "quantity": 2

}

```



---



\## Author



Nalluri Sravani



