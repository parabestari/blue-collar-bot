// src/types/context.ts


import { Context as GrammyContext } from 'grammy';


// Definisikan tipe data yang akan disimpan dalam session
export interface SessionData {
  applyingFor?: string;
  step?: string;
  [key: string]: any;
}


// Perluas interface Context bawaan dengan properti session
export interface Context extends GrammyContext {
  session: SessionData;
}
