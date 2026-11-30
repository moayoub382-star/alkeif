import type { Locale } from "@/i18n/config";
import { formatLeadTime } from "@/lib/reservations";

/**
 * API routes live outside `app/[locale]/`, so they don't get a `locale`
 * route param — the client includes its current locale in the request body
 * instead, and every validation/error string the server can send back is
 * looked up here. Kept small and flat (not the full site dictionary):
 * these are the only strings the three form API routes ever return.
 */

export function resolveApiLocale(value: unknown): Locale {
  return value === "ar" ? "ar" : "en";
}

export const apiMessages = {
  en: {
    tooManyRequests: "Too many requests. Please try again in a minute or call us directly.",
    tooManyRequestsShort: "Too many requests. Please try again shortly.",
    invalidBody: "Invalid request body.",
    badRequest: "We couldn't process this request. Please check the form and try again, or call us directly.",
    sendFailed: (phone: string) =>
      `We couldn't send your request right now. Please call us at ${phone} — we're sorry for the trouble.`,
    dateRequired: "Please select a date.",
    timeRequired: "Please select a time.",
    partySizeRequired: "Please select a party size.",
    nameRequired: "Name is required.",
    fullNameRequired: "Full name is required.",
    phoneRequired: "Phone number is required.",
    emailRequired: "A valid email is required.",
    subjectRequired: "Please select a subject.",
    messageRequired: "Message is required.",
    dateInvalid: "Please select a valid date.",
    closedThatDay: "We're closed that day. Please choose another date.",
    dateTooFar: (days: number) =>
      `We take reservations up to ${days} days in advance. Please choose an earlier date.`,
    invalidTimeForDate: "Please select a valid time for that date.",
    leadTime: (minutes: number) =>
      `Reservations need at least ${formatLeadTime(minutes, "en")} notice — please choose a later time.`,
    eventTypeRequired: "Please select an event type.",
    preferredDateRequired: "Please provide a preferred date, or select flexible.",
    guestCountRequired: "Estimated guest count is required.",
  },
  ar: {
    tooManyRequests: "عدد كبير جدًا من المحاولات. يرجى المحاولة بعد دقيقة أو التواصل معنا هاتفيًا مباشرة.",
    tooManyRequestsShort: "عدد كبير جدًا من المحاولات. يرجى المحاولة مرة أخرى بعد قليل.",
    invalidBody: "بيانات الطلب غير صالحة.",
    badRequest: "تعذّر معالجة هذا الطلب. يرجى مراجعة النموذج والمحاولة مرة أخرى، أو الاتصال بنا مباشرة.",
    sendFailed: (phone: string) =>
      `تعذّر إرسال طلبكم الآن. يرجى الاتصال بنا على ${phone} — نعتذر عن الإزعاج.`,
    dateRequired: "يرجى اختيار التاريخ.",
    timeRequired: "يرجى اختيار الوقت.",
    partySizeRequired: "يرجى اختيار عدد الضيوف.",
    nameRequired: "الاسم مطلوب.",
    fullNameRequired: "الاسم الكامل مطلوب.",
    phoneRequired: "رقم الهاتف مطلوب.",
    emailRequired: "يرجى إدخال بريد إلكتروني صحيح.",
    subjectRequired: "يرجى اختيار الموضوع.",
    messageRequired: "الرسالة مطلوبة.",
    dateInvalid: "يرجى اختيار تاريخ صحيح.",
    closedThatDay: "المطعم مغلق في هذا اليوم. يرجى اختيار تاريخ آخر.",
    dateTooFar: (days: number) => `نستقبل الحجوزات قبل ${days} يومًا كحد أقصى. يرجى اختيار تاريخ أقرب.`,
    invalidTimeForDate: "يرجى اختيار وقت صحيح لهذا التاريخ.",
    leadTime: (minutes: number) =>
      `يجب حجز الطاولة قبل ${formatLeadTime(minutes, "ar")} على الأقل من موعدها — يرجى اختيار وقت لاحق.`,
    eventTypeRequired: "يرجى اختيار نوع المناسبة.",
    preferredDateRequired: "يرجى تحديد تاريخ مفضّل، أو اختيار \"مرن بالمواعيد\".",
    guestCountRequired: "يرجى تقدير عدد الضيوف.",
  },
} as const;
