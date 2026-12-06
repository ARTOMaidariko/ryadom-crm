import { z } from "zod";

export const statuses = ["NEW", "CLARIFYING", "OPTIONS_SENT", "PARENT_REPLIED", "CLOSED"] as const;
export const statusLabels: Record<(typeof statuses)[number], string> = {
  NEW: "Новая заявка",
  CLARIFYING: "Уточняем дорогу и время",
  OPTIONS_SENT: "Предложили варианты",
  PARENT_REPLIED: "Родитель ответил",
  CLOSED: "Закрыли или отказались",
};

export const requestSchema = z.object({
  childAge: z.coerce.number().int("Возраст должен быть целым числом").min(4, "Возраст ребёнка — от 4 лет").max(12, "Возраст ребёнка — до 12 лет"),
  district: z.string().trim().min(2, "Укажите район или школу").max(120, "Слишком длинное название района"),
  convenientTime: z.string().trim().min(2, "Укажите удобное время").max(120, "Слишком длинное значение времени"),
  contactMethod: z.string().trim().min(2, "Укажите способ связи").max(120, "Слишком длинный способ связи"),
  status: z.enum(statuses, { error: "Выберите статус из списка" }),
  comment: z.string().trim().max(500, "Комментарий не должен превышать 500 символов").default(""),
});

export function parseRequestForm(formData: FormData) {
  return requestSchema.safeParse({
    childAge: formData.get("childAge"),
    district: formData.get("district"),
    convenientTime: formData.get("convenientTime"),
    contactMethod: formData.get("contactMethod"),
    status: formData.get("status"),
    comment: formData.get("comment") ?? "",
  });
}

export function firstError(error: z.ZodError) {
  return error.issues[0]?.message ?? "Проверьте заполненные данные";
}
