import React, { useEffect, useState } from 'react'
import axios from 'axios'
import EventCard from './EventCard'
export default function Events({ token, role }){
  const [events,setEvents]=useState([]); const [cats,setCats]=useState([]);
  const [filterCat,setFilterCat]=useState(''); const [filterTime,setFilterTime]=useState('all');
  useEffect(()=>{ fetchCats(); fetchEvents(); window.addEventListener('refreshEvents', fetchEvents);
   window.addEventListener('refreshCats', fetchCats);
    return ()=>{ window.removeEventListener('refreshEvents', fetchEvents); window.removeEventListener('refreshCats', fetchCats);

     } }, [])
  async function fetchCats(){ try{ const res = await axios.get('http://localhost:4000/api/admin/categories');
   setCats(res.data); }catch(e){ setCats([]);

    } }
  function buildQuery(){ const q=new URLSearchParams();
     q.set('published','true'); if(filterCat) q.set('category', filterCat); const now=new Date();
      if(filterTime==='today'){ const start=new Date(now); start.setHours(0,0,0,0); const end=new Date(now);
         end.setHours(23,59,59,999); q.set('from', start.toISOString());
          q.set('to', end.toISOString());
         } else if(filterTime==='week'){ const start=new Date(now);
           start.setDate(now.getDate()-now.getDay());
            start.setHours(0,0,0,0); const end=new Date(start);
             end.setDate(start.getDate()+6); end.setHours(23,59,59,999);
              q.set('from', start.toISOString());
               q.set('to', end.toISOString());
               } else if(filterTime==='month'){ const start=new Date(now.getFullYear(), now.getMonth(), 1);
                 const end=new Date(now.getFullYear(), now.getMonth()+1, 0); end.setHours(23,59,59,999);
                  q.set('from', start.toISOString()); q.set('to', end.toISOString()); } return q.toString();
                 }

  async function fetchEvents(){ const q=buildQuery();
     const res = await axios.get('http://localhost:4000/api/events?'+q);
      setEvents(res.data); }
  async function onRate(id, value){ try{ await axios.post('http://localhost:4000/api/events/'+id+'/rate', { rating: value }, { headers: token?{ Authorization:'Bearer '+token }:{} });
   fetchEvents();
   }catch(e){ alert('Klaida') } }
  async function onDelete(id){ if(!confirm('Ar tikrai ištrinti?')) return; try{ await axios.delete('http://localhost:4000/api/events/'+id, { headers:{ Authorization:'Bearer '+token } });
   fetchEvents(); }catch(e){ alert('Klaida') } }
  return (<main>
    <div className='controls mb-3 d-flex gap-2'>
      <select className='form-select' value={filterCat} onChange={e=>setFilterCat(e.target.value)}>
        <option value=''>Visos kategorijos</option>{cats.map(c=> 
        <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <select className='form-select' value={filterTime} onChange={e=>setFilterTime(e.target.value)}>
          <option value="all">Visi</option>
          <option value="today">Šiandien</option>
          <option value="week">Šią savaitę</option>
          <option value="month">Šį mėnesį</option>
          </select>
          <button className='btn btn-sm btn-outline-light' onClick={fetchEvents}>Atnaujinti</button>
          </div>
          <div className='row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3'>{events.map(ev=>
             <div key={ev.id} className='col'><EventCard ev={ev} onRate={onRate} onEdit={()=>{}} onDelete={()=>onDelete(ev.id)} role={role} token={token} />

    </div>)}
    </div>
    </main>) 
    
  }
