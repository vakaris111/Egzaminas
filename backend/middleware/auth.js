const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret';
function getUserFromHeader(req){ const auth = req.headers.authorization;
     if(!auth) return null;
      try{ const token = auth.split(' ')[1];
         return jwt.verify(token, JWT_SECRET);
         }catch(e){ return null; } }
function requireAuth(req,res,next){ const user = getUserFromHeader(req);
     if(!user) return res.status(401).json({ error:'Auth required' });
      req.user = user; next();
     }

module.exports = { requireAuth, getUserFromHeader };
