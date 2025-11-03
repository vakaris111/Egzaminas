import React, { useEffect, useState } from 'react'
import Login from './components/Login'
import Events from './components/Events'
import AdminPanel from './components/AdminPanel'
export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token')||null)
  const [userRole, setUserRole] = useState(localStorage.getItem('role')||null)
  const [userId, setUserId] = useState(localStorage.getItem('userId')||null)
  useEffect(()=>{ if(token) localStorage.setItem('token', token);

   else localStorage.removeItem('token');
   if(userRole) localStorage.setItem('role', userRole);
   else localStorage.removeItem('role');
   if(userId) localStorage.setItem('userId', userId);
   else localStorage.removeItem('userId');
   }, [token, userRole, userId])
  if(!token) return <div className='app center'><Login onLogin={(t,r,id)=>{ setToken(t); setUserRole(r)
   setUserId(id);
   }} />
   </div>

  return <div className='app'>
    <header className='header'>
      <h1>Renginiai.lt</h1>
      <div>
        <button className='btn btn-sm btn-outline-light' onClick={()=>{ localStorage.removeItem('token');
   localStorage.removeItem('role');
    localStorage.removeItem('userId');
     setToken(null); setUserRole(null);
      setUserId(null);
     }}>Atsijungti</button></div></header><Events token={token} role={userRole}/>{ userRole==='admin' && <AdminPanel token={token}/> }
     </div>

}
