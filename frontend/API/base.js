// เรียก backend ที่ "เครื่องเดียวกับที่เปิดเว็บ" พอร์ต 4201
// เปิดในเครื่องตัวเอง = localhost, เปิดบน Production = IP ของ Production
const host = import.meta.client ? window.location.hostname : 'localhost'
const port = import.meta.dev ? 3100 : 4201
export const server = `http://${host}:${port}`
const base = `${server}/api`
export const staff = `${base}/Staff`
export const eva = `${base}/Eva`
export const commit = `${base}/Commit`
export const api = `${base}`
