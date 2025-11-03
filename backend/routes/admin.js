const express = require('express');
const router = express.Router();
const { User, Event, Category } = require('../models');
const { requireAuth } = require('../middleware/auth');
router.get('/categories', async (req,res)=>{ const cats = await Category.findAll();
     res.json(cats);
     });

router.post('/categories', requireAuth, async (req,res)=>{ if(req.user.role!=='admin') return res.status(403).json({ error:'Admin only' });
 const { name, description } = req.body; if(!name) return res.status(400).json({ error:'Name required' });
  const cat = await Category.create({ name, description });
   res.json(cat); 
});

router.get('/events/pending', requireAuth, async (req,res)=>{ if(req.user.role!=='admin') return res.status(403).json({ error:'Admin only' });
 const list = await Event.findAll({ where:{ is_published:false, is_deleted:false } });
  res.json(list);
 });

router.post('/events/:id/publish', requireAuth, async (req,res)=>{ if(req.user.role!=='admin') return res.status(403).json({ error:'Admin only' });
 const id=req.params.id; const ev=await Event.findByPk(id); if(!ev) return res.status(404).json({ error:'Not found' });
  ev.is_published=true; await ev.save();
   res.json(ev);
 });

router.post('/users/:id/block', requireAuth, async (req,res)=>{ if(req.user.role!=='admin') return res.status(403).json({ error:'Admin only' }); const id=req.params.id;
 const u=await User.findByPk(id); if(!u) return res.status(404).json({ error:'Not found' }); u.is_blocked=true; await u.save();
  res.json({ ok:true });
 });
 
module.exports = router;
