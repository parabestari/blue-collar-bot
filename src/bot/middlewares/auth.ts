// src/middleware/auth.ts
import { NextFunction, Context } from 'grammy';

// Daftar user ID yang diizinkan, bisa sesuaikan sesuai kebutuhan
const allowedUserIds = new Set<number>([
  123456789, // Ganti dengan user ID sebenarnya
  987654321,
]);

export async function auth(ctx: Context, next: NextFunction) {
  const userId = ctx.from?.id;

  if (!userId) {
    await ctx.reply('Error: Tidak dapat mendeteksi informasi pengguna.');
    return;
  }

  if (!allowedUserIds.has(userId)) {
    await ctx.reply('Maaf, Anda tidak memiliki izin untuk menggunakan bot ini.');
    return;
  }

  // Jika sudah lolos pengecekan, lanjutkan ke handler berikutnya
  await next();
}
