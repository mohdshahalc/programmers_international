import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.SQLITE_STORAGE || './database.sqlite',
  logging: false,
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('SQLite Database Connected Successfully.');
    
    // Sync models
    await sequelize.sync({ force: false });
    
    // Auto-seed if database has no profiles
    const { autoSeed } = await import('./seedData.js');
    await autoSeed();
  } catch (error) {
    console.error(`Error connecting to SQLite: ${error.message}`);
    process.exit(1);
  }
};

export { sequelize };
export default connectDB;
