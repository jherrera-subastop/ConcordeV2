import { valorizacionPublicacion } from "./01-valorizacion-publicacion";
import { publicacionRevision } from "./02-publicacion-revision";
import { publicacionExitosa } from "./03-publicacion-exitosa";
import { condicionesAvisoPrevio } from "./04-condiciones-aviso-previo";
import { condicionesVigentes } from "./05-condiciones-vigentes";
import { incumplimientoBasicComprador, incumplimientoBasicVendedor } from "./06-07-incumplimiento-basic";
import type { EmailDraft } from "./shared";

export const EMAIL_DRAFTS: EmailDraft[] = [
  valorizacionPublicacion,
  publicacionRevision,
  publicacionExitosa,
  condicionesAvisoPrevio,
  condicionesVigentes,
  incumplimientoBasicComprador,
  incumplimientoBasicVendedor,
];
export const getEmailDraft = (id: string): EmailDraft | undefined => EMAIL_DRAFTS.find(draft => draft.id === id);
// Julio validated these three compositions for development on 2026-11-11.
// This does not authorize sending emails or approve the two legal notices.
const READY_FOR_DEVELOPMENT_IDS = new Set([
  "valorizacion-publicacion",
  "publicacion-revision",
  "publicacion-exitosa",
]);
export const isDraftReadyForDevelopment = (id: string): boolean => READY_FOR_DEVELOPMENT_IDS.has(id);
export { renderDraft, renderDraftBase } from "./shared";
