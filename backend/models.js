const { Sequelize, DataTypes } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();
const sequelize = new Sequelize(
    { dialect: 'sqlite', storage: process.env.DB_STORAGE || './db.sqlite', logging:false });
const User = sequelize.define('User', 
    { id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true}, name:DataTypes.STRING, email:{type:DataTypes.STRING,unique:true}, password_hash:DataTypes.STRING, role:{type:DataTypes.ENUM('user','admin'),defaultValue:'user'}, is_blocked:{type:DataTypes.BOOLEAN,defaultValue:false} }, { timestamps:true, underscored:true });
const Category = sequelize.define('Category', 
    { id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true}, name:{type:DataTypes.STRING,unique:true}, description:DataTypes.STRING }, { timestamps:true, underscored:true });
const Event = sequelize.define('Event', 
    { id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true}, title:DataTypes.STRING, description:DataTypes.TEXT, start_time:DataTypes.DATE, location:DataTypes.STRING, image_path:DataTypes.STRING, is_published:{type:DataTypes.BOOLEAN,defaultValue:false}, is_deleted:{type:DataTypes.BOOLEAN,defaultValue:false}, created_by:DataTypes.INTEGER }, { timestamps:true, underscored:true });
const Rating = sequelize.define('Rating', 
    { id:{type:DataTypes.INTEGER,primaryKey:true,autoIncrement:true}, rating:{type:DataTypes.TINYINT}, user_id:DataTypes.INTEGER }, { timestamps:true, underscored:true });

User.hasMany(Event,{foreignKey:'created_by'});
 Event.belongsTo(User,{foreignKey:'created_by'});

Category.hasMany(Event,{foreignKey:'category_id'});
 Event.belongsTo(Category,{foreignKey:'category_id'});

Event.hasMany(Rating,{foreignKey:'event_id'});
 Rating.belongsTo(Event,{foreignKey:'event_id'});

User.hasMany(Rating,{foreignKey:'user_id'});
 Rating.belongsTo(User,{foreignKey:'user_id'});
 
module.exports = { sequelize, User, Category, Event, Rating };
