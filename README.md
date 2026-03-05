# Sentiment Analysis Chat Application
This project is a real-time chat application with sentiment analysis features.  
Users can join chat rooms, send messages, and receive sentiment feedback on their own messages.  
The system integrates a frontend interface, a mock API server, and a WebSocket service for real-time communication.

## Features
- Real-time chat using WebSockets
- Sentiment analysis integration for messages
- Multiple chatroom support
- Token-based authentication
- Token expiry handling and redirection
- Selenium-based automated UI testing

## Technologies Used
- React
- JavaScript
- WebSocket
- JSON Server (Mock API)
- Node.js
- Selenium (Python)

## Project Structure
sentiment_chatroom_frontend/
├── public/
├── src/
├── db.json
└── routes.json

websocket-server/
└── index.js

## Development Testing Servers
To support frontend development before the backend services were available:
- **JSON Server** was used as a mock REST API.
- A lightweight **Node.js WebSocket server** was used to simulate real-time chat messaging.
These services allowed frontend features to be developed and tested independently before integrating with the production backend.


## Running the Project
### 1. Run the Frontend
cd sentiment_chatroom_frontend
npm install
npm start

Frontend will start at:
http://localhost:3000

2. Run the Mock API Server
cd sentiment_chatroom_frontend
npx json-server --watch public/db.json --routes public/routes.json --port 5001

3. Run the WebSocket Server
cd websocket-server
npm install
node index.js

# Automated Tests
Run Selenium test scripts using:
python3 src/tests/test_chatroom_single_user_flows.py

# Testing Sentiment Messages
Example test inputs:
I absolutely love this product!
> very_positive

This is the worst experience I've ever had.
> very_negative


Author
Sithumini Jayasinghe
Master of Computing - Curtin University