const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

router.post('/register', async (req,res)=>{ try{ const { name, email, password } = req.body;
 if(!email || !password) return res.status(400).json({ error:'Email and password required' });
 const exists = await User.findOne({ where:{ email } });
  if(exists) return res.status(400).json({ error:'Email exists' });
   const hash = await bcrypt.hash(password,10);
    const u = await User.create({ name, email, password_hash:hash });
     res.json({ id:u.id, email:u.email, name:u.name });
     }catch(e){ res.status(500).json({ error:'Server error' });

     } });

router.post('/login', async (req,res)=>{ try{ const { email, password } = req.body; const u = await User.findOne({ where:{ email } });
 if(!u) return res.status(400).json({ error:'Invalid credentials' });
  const ok = await bcrypt.compare(password, u.password_hash);

  if(!ok) return res.status(400).json({ error:'Invalid credentials' });

   if(u.is_blocked) return res.status(403).json({ error:'User blocked' });

    const token = jwt.sign({ id:u.id, role:u.role }, JWT_SECRET, { expiresIn:'12h' });
     res.json({ token, user:{ id:u.id, name:u.name, email:u.email, role:u.role } });

     }catch(e){ res.status(500).json({ error:'Server error' });

 } });

     
module.exports = router;
