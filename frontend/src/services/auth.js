import api from './api'

export async function login(username, password){
  const r = await api.post('/auth/token/', { username, password })
  localStorage.setItem('access', r.data.access)
  localStorage.setItem('refresh', r.data.refresh)
  try {
    const me = await api.get('/accounts/me/')
    const company = await api.get('/accounts/companies/me/')
    localStorage.setItem('company_id', company.data.id)
    localStorage.setItem('user', JSON.stringify(me.data))
  } catch {}
}

export function logout(){
  localStorage.removeItem('access')
  localStorage.removeItem('refresh')
  localStorage.removeItem('user')
  localStorage.removeItem('company_id')
}
