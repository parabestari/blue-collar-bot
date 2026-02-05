// src/middleware/session.ts


import { Context } from '../types/context';
import { NextFunction } from 'grammy';


// Penyimpanan session di memory (dapat diganti dengan database)
const sessions = new Map<number, any>();


export function sessionMiddleware() {
  return async (ctx: Context, next: NextFunction) => {
    const userId = ctx.from?.id;
    
    if (!userId) {
      return next();
    }
    
    // Ambil session yang sudah ada atau buat baru
    if (!sessions.has(userId)) {
      sessions.set(userId, {});
    }
    
    // Tambahkan session ke context
    ctx.session = sessions.get(userId);
    
    // Lanjutkan ke handler berikutnya
    await next();
    
    // Session otomatis tersimpan karena menggunakan reference
    // Jika menggunakan database, simpan perubahan di sini
  };
}


// Optional: Fungsi untuk membersihkan session
export function clearSession(userId: number) {
  sessions.delete(userId);
}


// Optional: Fungsi untuk mendapatkan semua session (untuk debugging)
export function getAllSessions() {
  return sessions;
}
