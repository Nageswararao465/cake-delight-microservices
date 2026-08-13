# Cake Delight

Cake Delight is a microservices-based cake ordering application built
using Node.js, Express, MongoDB, RabbitMQ and an API Gateway.

The application can be run using either Docker Compose or Kubernetes.
The project also includes predefined cake data, so a new developer does
not have to enter the cake catalog manually.

## Project Structure

``` text
Cake_Delight/
├── API_Gateway/
├── Catalog_Service/
├── Order_Service/
├── Notification_Service/
├── Rating_Service/
├── mongo-init/
│   └── init-cakes.js
├── k8s/
│   ├── namespace.yaml
│   ├── mongodb.yaml
│   ├── mongodb-seed.yaml
│   ├── rabbitmq.yaml
│   ├── catalog.yaml
│   ├── order.yaml
│   ├── notification.yaml
│   ├── rating.yaml
│   └── gateway.yaml
├── docker-compose.yml
├── README.md
└── .gitignore
```

## Prerequisites

Install the following before running the project:

-   Docker Desktop
-   Node.js
-   Git
-   kubectl (only needed for Kubernetes)

Check Docker:

``` powershell
docker --version
```

Check Node.js:

``` powershell
node --version
```

Check kubectl:

``` powershell
kubectl version --client
```

Make sure Docker Desktop is running before starting the application.

## Running with Docker Compose

Docker Compose is the easiest way to run the complete application
locally.

### 1. Clone the repository

``` powershell
git clone https://github.com/Nageswararao465/cake-delight-microservices
cd Cake_Delight
```

### 2. Start the application

``` powershell
docker compose up --build
```

This starts:

-   MongoDB
-   RabbitMQ
-   Catalog Service
-   Order Service
-   Notification Service
-   Rating Service
-   API Gateway

The API Gateway is available at:

``` text
http://localhost:3000
```

### 3. Check the containers

Open another PowerShell window:

``` powershell
docker ps
```

All application containers should be running.

## MongoDB

MongoDB is used by the application services for storing application
data.

The main catalog database is:

``` text
cake_catalog_db
```

MongoDB is exposed locally on:

``` text
localhost:27017
```

### Cake seed data

The initial cake data is stored in:

``` text
mongo-init/init-cakes.js
```

Docker Compose mounts this folder into MongoDB's initialization
directory.

On a fresh MongoDB data directory, the initialization script inserts the
predefined cake catalog.

MongoDB initialization scripts run only when the database is initialized
for the first time. If a Docker volume already contains data, changing
`init-cakes.js` will not automatically run the script again.

If a completely fresh Docker database is required:

``` powershell
docker compose down -v
docker compose up --build
```

Be careful with `docker compose down -v` because it removes the stored
Docker volume data.

## RabbitMQ

RabbitMQ is used for asynchronous communication between the services,
especially in the order and notification flow.

``` text
AMQP:       localhost:5672
Management: http://localhost:15672
```

## API Gateway

The API Gateway provides a single entry point for the frontend.

With Docker Compose:

``` text
http://localhost:3000
```

Requests are forwarded to the required microservice.

``` text
Frontend
   |
   v
API Gateway
   |
   +----> Catalog Service
   +----> Order Service
   +----> Notification Service
   +----> Rating Service
```

## Testing the Catalog API

Get all cakes:

``` powershell
curl http://localhost:3000/cakes
```

Filter by category:

``` powershell
curl "http://localhost:3000/cakes?category=Birthday"
```

Filter by price:

``` powershell
curl "http://localhost:3000/cakes?minPrice=500&maxPrice=1000"
```

Filter by availability:

``` powershell
curl "http://localhost:3000/cakes?availability=true"
```

Pagination:

``` powershell
curl "http://localhost:3000/cakes?page=1&limit=5"
```

## Frontend

Start the frontend using the instructions in the frontend project.

For Docker Compose, use:

``` text
http://localhost:3000
```

The UI can be used to:

-   View cakes
-   Filter cakes
-   Add cakes to the basket
-   Update basket items
-   Remove basket items
-   Checkout
-   View orders
-   Use rating functionality
-   Test the notification flow

# Running with Kubernetes

The Kubernetes configuration is available inside:

``` text
k8s/
```

The deployment contains:

-   MongoDB
-   RabbitMQ
-   Catalog Service
-   Order Service
-   Notification Service
-   Rating Service
-   API Gateway

## 1. Make sure Kubernetes is running

If using Docker Desktop, enable Kubernetes and wait until it is ready.

Check the node:

``` powershell
kubectl get nodes
```

The node should show `Ready`.

## 2. Create the namespace

``` powershell
kubectl apply -f k8s/namespace.yaml
```

Check:

``` powershell
kubectl get namespace cake-delight
```

## 3. Deploy MongoDB

``` powershell
kubectl apply -f k8s/mongodb.yaml
```

Check:

``` powershell
kubectl get pods -n cake-delight
```

MongoDB should eventually show:

``` text
1/1 Running
```

Check persistent storage:

``` powershell
kubectl get pvc -n cake-delight
```

The MongoDB PVC should show `Bound`.

## 4. Deploy RabbitMQ

``` powershell
kubectl apply -f k8s/rabbitmq.yaml
```

Check:

``` powershell
kubectl get pods -n cake-delight
```

## 5. Load the cake data

The Kubernetes setup uses:

``` text
k8s/mongodb-seed.yaml
```

to load the predefined cake catalog into MongoDB.

Run:

``` powershell
kubectl apply -f k8s/mongodb-seed.yaml
```

Check the Job:

``` powershell
kubectl get jobs -n cake-delight
```

Check the seed logs:

``` powershell
kubectl logs job/mongodb-seed -n cake-delight
```

The seed Job should finish successfully and initialize the cake catalog.

## 6. Deploy the application services

Catalog:

``` powershell
kubectl apply -f k8s/catalog.yaml
```

Order:

``` powershell
kubectl apply -f k8s/order.yaml
```

Notification:

``` powershell
kubectl apply -f k8s/notification.yaml
```

Rating:

``` powershell
kubectl apply -f k8s/rating.yaml
```

API Gateway:

``` powershell
kubectl apply -f k8s/gateway.yaml
```

## 7. Check the Kubernetes deployment

Check all pods:

``` powershell
kubectl get pods -n cake-delight
```

The application pods should show:

``` text
1/1 Running
```

Check deployments:

``` powershell
kubectl get deployments -n cake-delight
```

Check services:

``` powershell
kubectl get services -n cake-delight
```

The following services should be present:

``` text
mongodb
rabbitmq
catalog-service
order-service
notification-service
rating-service
api-gateway
```

## Kubernetes API Gateway

The API Gateway is exposed using a NodePort.

Current NodePort:

``` text
30000
```

Gateway URL:

``` text
http://localhost:30000
```

Test the cake catalog:

``` powershell
curl http://localhost:30000/cakes
```

You can also test:

``` powershell
curl "http://localhost:30000/cakes?category=Birthday"
```

``` powershell
curl "http://localhost:30000/cakes?minPrice=500&maxPrice=1000"
```

``` powershell
curl "http://localhost:30000/cakes?availability=true"
```

## Using the UI with Kubernetes

For the Kubernetes deployment, point the frontend API URL to:

``` text
http://localhost:30000
```

The request flow is:

``` text
Frontend
   |
   v
API Gateway :30000
   |
   +----> Catalog Service
   +----> Order Service
   +----> Notification Service
   +----> Rating Service
   |
   v
MongoDB / RabbitMQ
```

## Order and Notification Flow

After an order is completed, the Order Service uses RabbitMQ to
communicate with the Notification Service.

``` text
Customer
   |
   v
API Gateway
   |
   v
Order Service
   |
   v
RabbitMQ
   |
   v
Notification Service
```

This keeps notification processing separate from the main order request.

## Database and Data Model

MongoDB is used as the database for the application.

The Catalog Service uses:

``` text
cake_catalog_db
```

The cake data contains fields such as:

-   Cake ID
-   Name
-   Description
-   Category
-   Price
-   Availability
-   Image reference
-   Created/updated timestamps

The other services use their configured MongoDB databases for orders,
notifications and ratings.

The service-specific models are available in the `models` folders of the
respective services.

## Useful Kubernetes Commands

Check all pods:

``` powershell
kubectl get pods -n cake-delight
```

Check deployments:

``` powershell
kubectl get deployments -n cake-delight
```

Check services:

``` powershell
kubectl get services -n cake-delight
```

Check persistent storage:

``` powershell
kubectl get pvc -n cake-delight
```

Catalog logs:

``` powershell
kubectl logs deployment/catalog-service -n cake-delight
```

Order logs:

``` powershell
kubectl logs deployment/order-service -n cake-delight
```

Notification logs:

``` powershell
kubectl logs deployment/notification-service -n cake-delight
```

Rating logs:

``` powershell
kubectl logs deployment/rating-service -n cake-delight
```

Gateway logs:

``` powershell
kubectl logs deployment/api-gateway -n cake-delight
```

## Troubleshooting

### Pod shows `ImagePullBackOff`

Check the image configured in the deployment:

``` powershell
kubectl get deployment <service-name> -n cake-delight -o jsonpath="{.spec.template.spec.containers[0].image}"
```

Check local Docker images:

``` powershell
docker images
```

The image name in the Kubernetes YAML must match the image available to
the Kubernetes node.

### Pod shows `0/1 Running`

A pod can be running while its container is not ready.

Check:

``` powershell
kubectl describe pod <pod-name> -n cake-delight
```

Then check:

``` powershell
kubectl logs <pod-name> -n cake-delight
```

### Cakes are not appearing

Check the seed Job:

``` powershell
kubectl get jobs -n cake-delight
```

Then:

``` powershell
kubectl logs job/mongodb-seed -n cake-delight
```

Finally:

``` powershell
curl http://localhost:30000/cakes
```

## Stopping the Application

### Docker Compose

Stop the containers:

``` powershell
docker compose down
```

Stop the containers and remove the Docker volumes:

``` powershell
docker compose down -v
```

Use the second command only when you intentionally want to remove the
stored database data.

### Kubernetes

Remove the complete Kubernetes deployment:

``` powershell
kubectl delete namespace cake-delight
```

This removes the resources inside the `cake-delight` namespace.

## Quick Start

### Docker

``` powershell
git clone <YOUR_REPOSITORY_URL>
cd Cake_Delight
docker compose up --build
```

Then open the frontend.

### Kubernetes

``` powershell
git clone <YOUR_REPOSITORY_URL>
cd Cake_Delight

kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/mongodb.yaml
kubectl apply -f k8s/rabbitmq.yaml
kubectl apply -f k8s/mongodb-seed.yaml
kubectl apply -f k8s/catalog.yaml
kubectl apply -f k8s/order.yaml
kubectl apply -f k8s/notification.yaml
kubectl apply -f k8s/rating.yaml
kubectl apply -f k8s/gateway.yaml
```

Check:

``` powershell
kubectl get pods -n cake-delight
```

Then test:

``` powershell
curl http://localhost:30000/cakes
```

## End-to-End Flow

The main application flow is:

``` text
Browse cakes
     |
     v
Select cake
     |
     v
Add to basket
     |
     v
Checkout
     |
     v
Order created
     |
     v
RabbitMQ event
     |
     v
Notification processed
     |
     v
Order can be viewed/rated
```

The overall architecture is:

``` text
                    Cake Delight
                         |
                    Frontend / UI
                         |
                         v
                  API Gateway
                         |
       +-----------------+-----------------+
       |                 |                 |
       v                 v                 v
   Catalog             Order             Rating
       |                 |
       |                 v
       |              RabbitMQ
       |                 |
       |                 v
       |          Notification
       |
       v
    MongoDB
```

## Notes for New Developers

-   Docker Desktop should be running before starting Docker or
    Kubernetes.
-   Docker Compose and Kubernetes use separate MongoDB environments.
-   The predefined cake data is included in the project.
-   Docker loads the cake data through `mongo-init/init-cakes.js` on a
    fresh database.
-   Kubernetes loads the cake data through `mongodb-seed.yaml`.
-   MongoDB initialization scripts do not run again if an existing data
    volume is already present.
-   Do not commit `.env` files, passwords or other credentials.
-   Do not commit `node_modules` or temporary build files.

## Project Status

The following parts have been implemented and tested:

-   Microservices architecture
-   Catalog Service
-   Order Service
-   Notification Service
-   Rating Service
-   API Gateway
-   MongoDB
-   RabbitMQ
-   Docker Compose deployment
-   Kubernetes deployment
-   Kubernetes persistent storage
-   Kubernetes MongoDB seed data
-   Frontend integration
-   End-to-end application flow

The application has been tested through the UI, and the Kubernetes
deployment has been verified with the predefined cake catalog.
