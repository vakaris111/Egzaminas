import React, { useEffect, useState } from 'react'
import axios from 'axios'
import EventModal from './EventModal'
export default function AdminPanel({ token }){
  const [pending, setPending] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [cats, setCats] = useState([])
  useEffect(()=>{ fetchPending();
     fetchCats();
      window.addEventListener('refreshCats', fetchCats);
       return ()=> window.removeEventListener('refreshCats', fetchCats);
       }, [])
  async function fetchPending(){ try{ const res = await axios.get('http://localhost:4000/api/admin/events/pending', { headers:{ Authorization:'Bearer '+token } });
  setPending(res.data); }catch(e){ setPending([]);
   } }
  async function publish(id){ try{ await axios.post('http://localhost:4000/api/admin/events/'+id+'/publish', {}, { headers:{ Authorization:'Bearer '+token } }); fetchPending();
  alert('Patvirtinta'); }catch(e){ alert('Klaida') } }
  async function addCat(){ const name = prompt('Kategorijos pavadinimas');
  if(!name) return; try{ await axios.post('http://localhost:4000/api/admin/categories',{ name }, { headers:{ Authorization:'Bearer '+token } });
   window.dispatchEvent(new Event('refreshCats'));
    alert('Pridėta'); }catch(e){ alert('Klaida') } }
  async function fetchCats(){ try{ const res = await axios.get('http://localhost:4000/api/admin/categories');
  setCats(res.data)
 }catch(e){ setCats([]);

  } }
  function openCreate(){ setShowModal(true);

   }
  return (<footer style={{marginTop:30,padding:16,background:'#000'}}><div className='container'><h5 style={{color:'#fff'}}>Admin</h5>
  <div className='mb-2'>
    <button className='btn btn-sm btn-success me-2' onClick={addCat}>
      Pridėti kategoriją
      </button><button className='btn btn-sm btn-light' onClick={openCreate}>
        Pridėti renginį
        </button>
        </div>{ showModal && 
        <div className='modalBackdrop' onClick={()=>setShowModal(false)}>
          <div className='modalBox' onClick={e=>e.stopPropagation()}><EventModal token={token} existing={null} onSaved={()=>{ setShowModal(false); window.dispatchEvent(new Event('refreshEvents'));
           }} categories={cats} />
          </div>
  </div> }{ pending.length===0 && 
  <p style={{color:'#bbb'}}>
    Nėra laukiančių renginių
    </p> }{ pending.map(ev=> <div key={ev.id} className='p-2 mb-2' style={{background:'#0b0b0b',borderRadius:8}}>
      <h5 style={{margin:0}}>{ev.title}</h5>
      <p style={{color:'#999'}}>
        {ev.description}</p>
        <button className='btn btn-sm btn-success' onClick={()=>publish(ev.id)}>Patvirtinti</button>
        </div>) }
        </div>
        </footer>) }
