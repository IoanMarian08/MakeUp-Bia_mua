import 'dotenv/config';
import app from './index.js';
import { env } from './config/env.js';

const MAX_PORT_RETRIES = 10;

function startServer(port, attempt = 0) {
  const server = app.listen(port, () => {
    const suffix = port === env.port ? '' : ` (requested ${env.port})`;
    console.log(`Beauty booking API running on http://localhost:${port}${suffix}`);
  });

  server.on('error', (error) => {
    const canRetry =
      error.code === 'EADDRINUSE' &&
      env.nodeEnv !== 'production' &&
      attempt < MAX_PORT_RETRIES;

    if (canRetry) {
      const nextPort = port + 1;
      console.warn(`Port ${port} is already in use. Trying ${nextPort}...`);
      startServer(nextPort, attempt + 1);
      return;
    }

    console.error(error.message);
    process.exit(1);
  });
}

startServer(env.port);
