import dotenv from 'dotenv';


dotenv.config();


export const config = {
  bot: {
    token: process.env.TELEGRAM_BOT_TOKEN || '',
    username: process.env.BOT_USERNAME || '',
  },
  server: {
    port: parseInt(process.env.PORT || '3000', 10),
    env: process.env.NODE_ENV || 'development',
  },
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    name: process.env.DB_NAME || '',
    user: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
  },
};
