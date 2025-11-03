import React, { useState } from 'react'
import axios from 'axios'
export default function EventModal({ token, existing=null, onSaved, categories=[] }){
  const [title,setTitle]=useState(existing?.title||'');
  const [description,setDescription]=useState(existing?.description||'');
  const [category,setCategory]=useState(existing?.category_id||'');
  const [startTime,setStartTime]=useState(existing?.start_time? new Date(existing.start_time).toISOString().slice(0,16):'');
  const [location,setLocation]=useState(existing?.location||'');
  const [file,setFile]=useState(null)
  async function submit(e){ e.preventDefault(); if(!title||!startTime) return alert('Įveskite pavadinimą ir laiką');
  const form = new FormData();
    form.append('title', title);
     form.append('description', description); form.append('category_id', category||'');
      form.append('start_time', new Date(startTime).toISOString());
       form.append('location', location); if(file) form.append('image', file);
        try{ if(existing){ await axios.put('http://localhost:4000/api/events/'+existing.id, form, { headers:{ Authorization:'Bearer '+token, 'Content-Type':'multipart/form-data' } });
         alert('Atnaujinta'); } else { await axios.post('http://localhost:4000/api/events', form, { headers:{ Authorization:'Bearer '+token, 'Content-Type':'multipart/form-data' } });
         alert('Sukurta'); } window.dispatchEvent(new Event('refreshEvents'));
          onSaved && onSaved(); }catch(e){ alert('Klaida') } }
  return (<form onSubmit={submit}><input className='form-control mb-2' value={title} onChange={e=>setTitle(e.target.value)} placeholder='Pavadinimas' /><textarea className='form-control mb-2' value={description} onChange={e=>setDescription(e.target.value)} placeholder='Aprašymas' />
  <select className='form-select mb-2' value={category} onChange={e=>setCategory(e.target.value)}>
    <option value=''>-- Kategorija --</option>
    {categories.map(c=> <option key={c.id} value={c.id}>{c.name}</option>)}
    </select>
    <input className='form-control mb-2' type='datetime-local' value={startTime} onChange={e=>setStartTime(e.target.value)} />
    <input className='form-control mb-2' value={location} onChange={e=>setLocation(e.target.value)} placeholder='Vieta' />
    <input className='form-control mb-2' type='file' accept='image/*' onChange={e=>setFile(e.target.files[0])} />
    <div className='d-flex gap-2'>
      <button className='btn btn-primary' type='submit'>Išsaugoti</button>
      <button type='button' className='btn btn-secondary' onClick={onSaved}>Uždaryti</button>
    </div>
    </form>) 
    }

