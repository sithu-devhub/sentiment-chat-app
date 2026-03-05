// server.js

// Author 
// Name: Jayasinghege Don Madhusha Sithumini Jayasinghe 
// Student ID: 22466972


const jsonServer = require('json-server');
const path = require('path');

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'public', 'db.json'));
const middlewares = jsonServer.defaults();
const routes = require('./public/routes.json');

server.use(middlewares);
server.use(jsonServer.rewriter(routes));
server.use(router);

server.listen(5001, () => {
  console.log('JSON Server running on http://localhost:5001');
});
