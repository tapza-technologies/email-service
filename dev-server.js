import 'dotenv/config';
import express from 'express';
import handler from './api/request-demo.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.all('/api/request-demo', handler);

app.listen(PORT, () => {
  console.log(`Email service running at http://localhost:${PORT}`);
  console.log(`API: POST http://localhost:${PORT}/api/request-demo`);
});
