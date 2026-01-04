export const WHATSAPP_NUMBER = "5511952144490";
export const WHATSAPP_MESSAGE = "Seja bem vindo ao seu próximo nível! Trabalho com dois formatos bem específicos. Qual deles você busca agora: Mentoria ou Palestra?";

export const getWhatsAppLink = (customMessage?: string) => {
  const message = customMessage || WHATSAPP_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};