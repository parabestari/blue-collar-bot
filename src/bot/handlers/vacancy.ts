import { Context } from 'grammy';
import { VacancyService } from '../../services/vacancyService';


const vacancyService = new VacancyService();


export const vacancyHandler = async (ctx: Context) => {
  const vacancies = vacancyService.getAllVacancies();
  
  if (vacancies.length === 0) {
    await ctx.reply('Maaf, saat ini tidak ada lowongan tersedia.');
    return;
  }


  let message = '*📋 Lowongan Tersedia:*\n\n';
  
  vacancies.forEach((vacancy, index) => {
    message += `${index + 1}. *${vacancy.title}*\n`;
    message += `   🏢 ${vacancy.company}\n`;
    message += `   📍 ${vacancy.location}\n`;
    message += `   💰 Rp${vacancy.salary.min.toLocaleString('id-ID')} - Rp${vacancy.salary.max.toLocaleString('id-ID')}\n\n`;
  });


  message += 'Ketik nomor lowongan untuk detail lebih lanjut atau /apply [nomor] untuk melamar.';
  
  await ctx.reply(message, { parse_mode: 'Markdown' });
};
