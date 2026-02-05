import { bot } from './bot/bot';


async function main() {
  console.log('Starting bot...');
  
  // Start bot
  await bot.start({
    drop_pending_updates: true,
  });
  
  console.log(`Bot ${bot.botInfo.username} is running...`);
}


main().catch(err => {
  console.error('Error starting bot:', err);
  process.exit(1);
});
