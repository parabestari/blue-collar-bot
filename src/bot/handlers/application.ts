// src/handlers/application.ts


import { Context } from '../../types/context';
import { VacancyService } from '../../services/vacancyService';


const vacancyService = new VacancyService();


export const applicationHandler = async (ctx: Context) => {
  const text = ctx.message?.text || '';
  
  if (text.startsWith('/apply')) {
    const parts = text.split(' ');
    const vacancyNumber = parseInt(parts[1]);
    
    if (isNaN(vacancyNumber)) {
      await ctx.reply('Format yang benar: /apply [nomor lowongan]');
      return;
    }
    
    const vacancies = vacancyService.getAllVacancies();
    const selectedVacancy = vacancies[vacancyNumber - 1];
    
    if (!selectedVacancy) {
      await ctx.reply('Lowongan tidak ditemukan.');
      return;
    }
    
    // Mulai proses aplikasi
    ctx.session = ctx.session || {};
    ctx.session.applyingFor = selectedVacancy.id;
    
    await ctx.reply(
      `Anda akan melamar untuk posisi *${selectedVacancy.title}* di ${selectedVacancy.company}.\n\n` +
      `Silakan kirim data Anda dengan format:\n\n` +
      `*Nama Lengkap:*\n` +
      `*No. HP:*\n` +
      `*Email:*\n` +
      `*Pengalaman:*\n\n` +
      `Ketik /cancel untuk membatalkan.`,
      { parse_mode: 'Markdown' }
    );
  } else if (ctx.session?.applyingFor) {
    // Proses data aplikasi
    const vacancy = vacancyService.getVacancyById(ctx.session.applyingFor);
    
    if (!vacancy) {
      await ctx.reply('Lowongan tidak valid.');
      ctx.session.applyingFor = undefined;
      return;
    }
    
    // Parse data aplikasi (simplified)
    const lines = text.split('\n').filter(line => line.trim());
    
    // Perbaikan: ganti &lt; dengan &lt;
    if (lines.length < 4) {
      await ctx.reply('Mohon lengkapi semua data: Nama, No. HP, Email, dan Pengalaman.');
      return;
    }
    
    const [nama, hp, email, pengalaman] = lines;
    
    // Simpan aplikasi (dalam implementasi nyata, simpan ke database)
    console.log('Aplikasi Baru:', {
      vacancyId: vacancy.id,
      userId: ctx.from?.id,
      nama,
      hp,
      email,
      pengalaman,
    });
    
    await ctx.reply(
      `✅ *Aplikasi berhasil dikirim!*\n\n` +
      `Detail aplikasi:\n` +
      `Posisi: ${vacancy.title}\n` +
      `Nama: ${nama}\n` +
      `No. HP: ${hp}\n` +
      `Email: ${email}\n\n` +
      `Tim HR akan menghubungi Anda jika aplikasi sesuai kualifikasi.\n\n` +
      `Terima kasih telah melamar!`,
      { parse_mode: 'Markdown' }
    );
    
    ctx.session.applyingFor = undefined;
  }
};
