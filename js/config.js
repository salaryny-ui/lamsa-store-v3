export const LOW_STOCK = 5
export const PAGE_SIZE = 8

export const CITIES = ['غزة', 'خانيونس', 'رفح', 'دير البلح', 'النصيرات', 'جباليا', 'رام الله', 'نابلس', 'الخليل', 'بيت لحم', 'جنين']

export const ORDER_STATUSES = Object.freeze({
  pending: { label: 'قيد الانتظار', en: 'Pending', icon: 'clock' },
  processing: { label: 'قيد التجهيز', en: 'Processing', icon: 'box' },
  delivered: { label: 'تم التوصيل', en: 'Delivered', icon: 'check' },
  cancelled: { label: 'ملغى', en: 'Cancelled', icon: 'close' },
})

export const STOCK_STATUSES = Object.freeze({
  in: { label: 'متوفر', icon: 'check' },
  low: { label: 'مخزون منخفض', icon: 'alert' },
  out: { label: 'نفدت الكمية', icon: 'close' },
  off: { label: 'البيع موقوف', icon: 'pause' },
})
