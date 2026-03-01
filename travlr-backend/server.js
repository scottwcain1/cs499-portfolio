require('./app_api/models/db');       
const http = require('http');
const app = require('./app');         

const port = process.env.PORT || 3000;
app.set('port', port);

const server = http.createServer(app);

server.listen(port, () => {
  console.log('API server running on port ' + port);
});