import React, { useState } from 'react'
import axios from 'axios'
export default function Register({ onRegistered }){
  const [name,setName]=useState(''); const [email,setEmail]=useState('');
  const [password,setPassword]=useState('')
  async function submit(e){ e.preventDefault();
     try{ await axios.post('http://localhost:4000/api/auth/register',{ name,email,password });
      alert('Registracija pavyko'); onRegistered && onRegistered();
     }catch(e){ alert('Klaida') } }

  return (<div className='mt-3'>
  <input className='form-control mt-2' placeholder='Vardas' value={name} onChange={e=>setName(e.target.value)} />
  <input className='form-control mt-2' placeholder='El. paštas' value={email} onChange={e=>setEmail(e.target.value)} />
  <input className='form-control mt-2' placeholder='Slaptažodis' type='password' value={password} onChange={e=>setPassword(e.target.value)} />
  <button className='btn btn-success mt-2 w-100' onClick={submit}>Registruotis</button>
  </div>
  )

}
