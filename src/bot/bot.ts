import { Bot, GrammyError, HttpError } from 'grammy';
import { Context } from '../types/context';
import { config } from '../config';
import { sessionMiddleware } from '../middleware/session';
import { startHandler } from './handlers/start';
import { vacancyHandler } from './handlers/vacancy';
import { applicationHandler } from './handlers/application';


// Bot dengan custom context
const bot = new Bot<Context>(config.bot.token);

// Gunakan session middleware
bot.use(sessionMiddleware());

// Register handlers
bot.command('start', startHandler);
bot.command('vacancy', vacancyHandler);
bot.on('message:text', applicationHandler);


// Error handling
bot.catch((err) => {
  const ctx = err.ctx;
  console.error(`Error while handling update ${ctx.update.update_id}:`);
  const e = err.error;
  if (e instanceof GrammyError) {
    console.error('Error in request:', e.description);
  } else if (e instanceof HttpError) {
    console.error('Could not contact Telegram:', e);
  } else {
    console.error('Unknown error:', e);
  }
});


export { bot };
