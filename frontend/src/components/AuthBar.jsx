import { useState } from 'react'
import { login, logout } from '../services/auth'

export default function AuthBar(){
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('admin123')
  const [logged, setLogged] = useState(!!localStorage.getItem('access'))

  const onLogin = async () => {
    try{
      await login(username, password)
      setLogged(true)
      alert('Logged in')
    }catch(e){
      alert('Login failed')
    }
  }

  const onLogout = () => { logout(); setLogged(false) }

  if(logged){
    const user = JSON.parse(localStorage.getItem('user')||'{}')
    return (
      <div className="authbar">
        <span>Hi, {user.username || 'user'}</span>
        <button onClick={onLogout}>Logout</button>
      </div>
    )
  }

  return (
    <div className="authbar">
      <input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} />
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button onClick={onLogin}>Login</button>
    </div>
  )
}
