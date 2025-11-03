import React, { useState, useEffect } from 'react'
export default function EventCard({ ev, onRate, onEdit, onDelete, role, token }){
  const [localVote, setLocalVote] = useState(null);
  const [hover,setHover]=useState(0)
  const userId = localStorage.getItem('userId')
  useEffect(()=>{ const key = userId ? ('vote_'+ev.id+'_'+userId) : ('vote_'+ev.id+'_anon');
   const v=localStorage.getItem(key); if(v) setLocalVote(parseInt(v)); else setLocalVote(null);
   }, [ev.id, userId])
  function handleRate(val){
    const key = userId ? ('vote_'+ev.id+'_'+userId) : ('vote_'+ev.id+'_anon');
    if(!userId && localStorage.getItem(key)) return alert('Jau balsavai (anon.)');
    localStorage.setItem(key, val);
    setLocalVote(val);
    onRate(ev.id, val);
  }
  const avg = ev.avg_rating || 0;
  const when = new Date(ev.start_time).toLocaleString('lt-LT', { year:'numeric', month:'short', day:'numeric', hour:'2-digit', minute:'2-digit', hour12:false });
  return (<div className='card h-100 text-white' style={{background:'#111',border:'1px solid #222'}}>
    <div style={{height:160,overflow:'hidden',display:'flex',alignItems:'center',justifyContent:'center',background:'#0b0b0b'}}>
      { ev.image_path ? <img src={'http://localhost:4000'+ev.image_path} style={{width:'100%',height:'100%',objectFit:'cover'}} alt=''/>
       : <div style={{color:'#666'}}>No image
       </div>
        }</div>
        <div className='card-body'>
          <h5 style={{marginBottom:6}}>{ev.title}</h5>
        <p className='text-muted small' style={{color:'#bbb',minHeight:40}}>
          {ev.description}</p>
          <p className='small' style={{color:'#999'}}>{when} • {ev.location}</p>
          </div>
          <div className='card-footer d-flex justify-content-between align-items-center' style={{background:'#111'}}>
            <div style={{color:'#fff'}}>Vid.: <strong>{avg}</strong> ({ev.votes_count||0})</div>
            <div className='d-flex gap-2 align-items-center'>
              <div style={{display:'flex',gap:6}} onMouseLeave={()=>setHover(0)}>{[1,2,3,4,5].map(n=> (<span key={n} style={{cursor:'pointer',fontSize:18,color: (hover>=n || Math.round(avg)>=n || (localVote||0)>=n) ? '#ffd54a':'#666'}} onMouseEnter={()=>setHover(n)} onClick={()=>handleRate(n)}>★</span>))}
                </div>{ role==='admin' && <><button className='btn btn-sm btn-outline-light' onClick={onEdit}>Redaguoti</button>
                <button className='btn btn-sm btn-danger' onClick={onDelete}>Ištrinti</button></> }
                </div>
                </div>
                </div>) }
