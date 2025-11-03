import React, { useState } from 'react'
import axios from 'axios'
import Register from './Register'
export default function Login({ onLogin }){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [showReg,setShowReg]=useState(false)
  async function submit(e){ e.preventDefault();
     try{ const res=await axios.post('http://localhost:4000/api/auth/login',{ email,password });
  const token = res.data.token; const role = res.data.user.role; const id = res.data.user.id;
  onLogin(token, role, id);
 }catch(e){ alert('Neteisingi duomenys') } }
  return (<div className='login box'>
    <form onSubmit={submit}>
      <h2>Prisijungimas</h2>
      <input className='form-control' placeholder='El. paštas' value={email} onChange={e=>setEmail(e.target.value)} />
      <input className='form-control mt-2' placeholder='Slaptažodis' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
      <button className='btn btn-light mt-3 w-100'>Prisijungti</button>
      <div className='text-center mt-2'><button type='button' className='btn btn-link text-white' onClick={()=>setShowReg(s=>!s)}>Registruotis</button>
      </div>{ showReg && <Register onRegistered={()=>setShowReg(false)} /> }
      </form>
      </div>)
}
