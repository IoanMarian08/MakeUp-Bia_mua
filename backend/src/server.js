import 'dotenv/config';
import app from './index.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`Beauty booking API running on port ${env.port}`);
});
