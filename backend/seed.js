const bcrypt = require('bcrypt');
const { sequelize, User, Category, Event } = require('./models');
async function seed(){ await sequelize.sync({ force:true });
const adminPw=await bcrypt.hash('AdminPassword123',10);
const admin = await User.create({ name:'Administratorius', email:'admin@example.com', password_hash:adminPw, role:'admin' });
const userPw=await bcrypt.hash('UserPassword123',10);
const user = await User.create({ name:'Vartotojas', email:'user@example.com', password_hash:userPw, role:'user' });
const cat1 = await Category.create({ name:'Kultūra', description:'Koncertai, parodos' });
const cat2 = await Category.create({ name:'Sportas', description:'Varžybos' });
await Event.create({ title:'Vilniaus miesto dienos koncertas', description:'Nemokamas koncertas', category_id:cat1.id, start_time:new Date(Date.now()+24*3600*1000), location:'Miesto parkas', image_path:null, created_by:admin.id, is_published:true });
await Event.create({ title:'Jaunimo krepšinio turnyras', description:'Dalyvauja komandos', category_id:cat2.id, start_time:new Date(Date.now()+3*24*3600*1000), location:'Sporto arena', image_path:null, created_by:user.id, is_published:true });
process.exit(0);
 }
seed();
