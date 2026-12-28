// مصدر البيانات عند تشغيل JSON Server
async function request(path, { method = 'GET', body } = {}) {
  let response
  try {
    response = await fetch(`api/${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('تعذّر الاتصال بخادم البيانات. تأكد من تشغيله بالأمر npm start')
  }
  if (!response.ok) throw new Error(`تعذّر تنفيذ العملية على الخادم (رمز ${response.status})`)
  return response.json()
}

const item = (resource, id) => `${resource}/${encodeURIComponent(id)}`

export const restSource = {
  mode: 'server',
  list: (resource) => request(resource),
  create: (resource, data) => request(resource, { method: 'POST', body: data }),
  update: (resource, id, patch) => request(item(resource, id), { method: 'PATCH', body: patch }),
  remove: async (resource, id) => { await request(item(resource, id), { method: 'DELETE' }) },
}
