import { gap, greeting, paragraph, s, type EmailDraft } from "./shared";

const bannerTitle = "Notificación de incumplimiento reportado";

function basicIncumplimiento(role: "comprador" | "vendedor"): EmailDraft {
  const comprador = role === "comprador";
  const source = comprador
    ? "https://vmc-subastop.slack.com/archives/D08G18L4552/p1797970769714369"
    : "https://vmc-subastop.slack.com/archives/D08G18L4552/p1797970972224029";

  return {
    id: `incumplimiento-basic-${role}`,
    name: `${comprador ? "06" : "07"} · Incumplimiento reportado · ${comprador ? "Comprador" : "Vendedor"}`,
    subject: `Importante: Revisión de incumplimiento como ${role} en la oferta Basic {{vehiculo}}`,
    preheader: "Puedes presentar tus descargos y evidencias para la revisión del reporte.",
    bannerTitle,
    category: "Negociable Basic",
    preset: { banner: "texto-apilado", footer: "footer-compact", tone: "dark" },
    concept: "Aviso para solicitar descargos sobre un reporte. No comunica una sanción ni una decisión final.",
    source: `Texto de Silvana Almandoz, 22/12/2026: ${source}. ${comprador ? "Asunto según la fuente." : "Asunto propuesto por simetría con el aviso a comprador; pendiente de validación."}`,
    pending: [
      "Validar el plazo del borrador y desde cuándo corre, conforme a las Condiciones y Términos aplicables.",
      "Confirmar el canal o Reply-To oficial para recibir descargos y evidencias. El enlace del pie lleva a Centro de Ayuda; no sustituye ese canal.",
      "Resolver y escapar {{nombre}}, {{vehiculo}} y {{motivo_disputa}} antes de usar. Resumir el motivo sin revelar datos privados de la contraparte.",
    ],
    sections: [
      s("title", { text: bannerTitle }), gap(),
      greeting(), gap("12"),
      paragraph(`Hemos recibido un reporte sobre un incumplimiento de tus responsabilidades como ${role} en la oferta Basic del {{vehiculo}}.`), gap(),
      paragraph("__Motivo:__ {{motivo_disputa}}"), gap(),
      paragraph("Conforme a nuestras Condiciones y Términos, dispones de tres (3) días hábiles para presentar tus descargos y las evidencias que consideres pertinentes."), gap(),
      paragraph("Si no recibimos respuesta dentro del plazo indicado, continuaremos con la evaluación utilizando la información disponible. Si se acredita el incumplimiento, podremos aplicar las medidas correspondientes conforme a las Condiciones y Términos vigentes."), gap("24"),
    ],
  };
}

export const incumplimientoBasicComprador = basicIncumplimiento("comprador");
export const incumplimientoBasicVendedor = basicIncumplimiento("vendedor");
