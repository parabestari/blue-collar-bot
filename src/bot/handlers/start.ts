import { Context } from 'grammy';


export const startHandler = async (ctx: Context) => {
  const welcomeMessage = `
🤖 *Selamat datang di Bot Rekrutmen Blue Collar!*


Saya adalah bot yang akan membantu Anda:
• Mencari lowongan kerja blue collar
• Melamar pekerjaan
• Melacak status aplikasi


Gunakan perintah:
• /vacancy - Melihat lowongan tersedia
• /help - Bantuan penggunaan bot


Mari mulai mencari pekerjaan yang cocok untuk Anda!
  `;


  await ctx.reply(welcomeMessage, { parse_mode: 'Markdown' });
};
