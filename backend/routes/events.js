const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const { Event, Category, Rating } = require('../models');
const { requireAuth, getUserFromHeader } = require('../middleware/auth');
router.get('/', async (req,res)=>{
  try{
    const where = { is_deleted:false };
    if(req.query.published==='true') where.is_published=true;
    if(req.query.category) where.category_id=req.query.category;
    if(req.query.from || req.query.to){ where.start_time = {}; if(req.query.from) where.start_time['$gte'] = new Date(req.query.from); if(req.query.to) where.start_time['$lte'] = new Date(req.query.to);
   }

    const events = await Event.findAll({ where, include: [Category], order:[['start_time','ASC']] });
    const out = await Promise.all(events.map(async ev=>{
      const agg = await Rating.findAll({ where:{ event_id:ev.id } });
      const votes = agg.length;
      const total = agg.reduce((s,r)=>s + (r.rating||0), 0);
      const avg = votes? (total / votes) : 0;
      return { ...ev.toJSON(), votes_count: votes, avg_rating: Number(avg.toFixed(2)) };
    }));

    res.json(out);
  }catch(e){ res.status(500).json({ error:'Server error' }); }
});

router.post('/', requireAuth, upload.single('image'), async (req,res)=>{
  try{
    if(req.user.role !== 'admin') return res.status(403).json({ error:'Admin only' });
    const { title, description, category_id, start_time, location } = req.body;
    if(!title || !start_time) return res.status(400).json({ error:'Title and start_time required' });
    const start = new Date(start_time);
    if(isNaN(start.getTime())) return res.status(400).json({ error:'Invalid start_time' });
    const image_path = req.file ? ('/uploads/' + req.file.filename) : null;
    const ev = await Event.create({ title, description, category_id:category_id||null, start_time:start, location, image_path, created_by:req.user.id, is_published:false });
    res.json(ev);
  }catch(e){ res.status(500).json({ error:'Server error' });
 }
});

router.put('/:id', requireAuth, upload.single('image'), async (req,res)=>{
  try{
    const id = req.params.id;
    const ev = await Event.findByPk(id);
    if(!ev) return res.status(404).json({ error:'Not found' });
    if(ev.created_by !== req.user.id && req.user.role!=='admin') return res.status(403).json({ error:'Forbidden' });
    const { title, description, category_id, start_time, location, is_published } = req.body;
    if(title!==undefined) ev.title=title;
    if(description!==undefined) ev.description=description;
    if(category_id!==undefined) ev.category_id=category_id;
    if(start_time!==undefined){ const s=new Date(start_time); if(isNaN(s.getTime())) return res.status(400).json({ error:'Invalid start_time' }); ev.start_time=s;
   }

    if(location!==undefined) ev.location=location;
    if(req.file) ev.image_path = '/uploads/' + req.file.filename;
    if(is_published!==undefined && req.user.role==='admin') ev.is_published=!!is_published;
    await ev.save();
    res.json(ev);
  }catch(e){ res.status(500).json({ error:'Server error' });
 }
});

router.delete('/:id', requireAuth, async (req,res)=>{
  try{
    const id = req.params.id;
    const ev = await Event.findByPk(id);
    if(!ev) return res.status(404).json({ error:'Not found' });
    if(ev.created_by !== req.user.id && req.user.role!=='admin') return res.status(403).json({ error:'Forbidden' });
    ev.is_deleted = true;
    await ev.save();
    res.json({ ok:true });
  }catch(e){ res.status(500).json({ error:'Server error' });
 }
});

router.post('/:id/rate', async (req,res)=>{
  try{
    const id = req.params.id;
    const { rating } = req.body;
    const user = getUserFromHeader(req);
    const rVal = parseInt(rating) || 1;
    if(rVal < 1 || rVal > 5) return res.status(400).json({ error:'Invalid rating' });
    if(user){
      const existing = await Rating.findOne({ where:{ event_id:id, user_id:user.id } });
      if(existing){ existing.rating = rVal; await existing.save(); }
      else await Rating.create({ event_id:id, user_id:user.id, rating:rVal });
    } 
    else {
      await Rating.create({ event_id:id, user_id:null, rating:rVal });
    }

    const agg = await Rating.findAll({ where:{ event_id:id } });
    const votes = agg.length;
    const total = agg.reduce((s,r)=>s + (r.rating||0), 0);
    const avg = votes? (total / votes) : 0;
    res.json({ ok:true, votes_count:votes, avg_rating: Number(avg.toFixed(2)) });
  }catch(e){ res.status(500).json({ error:'Server error' });
 }
});

module.exports = router;
