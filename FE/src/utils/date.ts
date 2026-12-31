import { format, parseISO, isValid } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'

export function formatIndonesianDate(isoDate: string, pattern = 'd MMMM yyyy'): string {
  const parsed = parseISO(isoDate)
  if (!isValid(parsed)) return isoDate
  return format(parsed, pattern, { locale: idLocale })
}

export function formatMonthYear(date: Date): string {
  return format(date, 'MMMM yyyy', { locale: idLocale })
}
