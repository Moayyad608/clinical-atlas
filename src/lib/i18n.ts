const read = () => { try { return localStorage.getItem('lang') === 'ar' } catch { return false } }
export const AR = read()
export const t = (en: string, ar: string) => (AR ? ar : en)
export const dir = AR ? 'rtl' : 'ltr'
export function switchLang() { try { localStorage.setItem('lang', AR ? 'en' : 'ar') } catch { return } location.reload() }
