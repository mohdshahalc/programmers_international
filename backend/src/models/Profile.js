import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Profile = sequelize.define('Profile', {
  _id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  id: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  height: {
    type: DataTypes.STRING,
  },
  heightCm: {
    type: DataTypes.INTEGER,
  },
  religion: {
    type: DataTypes.STRING,
  },
  caste: {
    type: DataTypes.STRING,
  },
  education: {
    type: DataTypes.STRING,
  },
  profession: {
    type: DataTypes.STRING,
  },
  location: {
    type: DataTypes.STRING,
  },
  image: {
    type: DataTypes.TEXT,
  },
  verified: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  premium: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
  gender: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isIn: [['Bride', 'Groom']],
    },
  },
  star: {
    type: DataTypes.STRING,
  },
  dob: {
    type: DataTypes.STRING,
  },
  tob: {
    type: DataTypes.STRING,
  },
  maritalStatus: {
    type: DataTypes.STRING,
    defaultValue: 'Never Married',
  },
  memberSince: {
    type: DataTypes.STRING,
    defaultValue: 'Jan 2024',
  },
  lastUpdated: {
    type: DataTypes.STRING,
    defaultValue: '2d ago',
  },
  employedIn: {
    type: DataTypes.STRING,
    defaultValue: 'India',
  },
  state: {
    type: DataTypes.STRING,
  },
  income: {
    type: DataTypes.STRING,
  },
  fathersName: {
    type: DataTypes.STRING,
  },
  fathersAge: {
    type: DataTypes.STRING,
  },
  fathersJob: {
    type: DataTypes.STRING,
  },
  mothersName: {
    type: DataTypes.STRING,
  },
  mothersAge: {
    type: DataTypes.STRING,
  },
  mothersJob: {
    type: DataTypes.STRING,
  },
  siblingDetails: {
    type: DataTypes.STRING,
  },
  birthTime: {
    type: DataTypes.STRING,
  },
  janmaSistaDasa: {
    type: DataTypes.STRING,
  },
  endDasa: {
    type: DataTypes.STRING,
  },
  dobMalayalam: {
    type: DataTypes.STRING,
  },
  dobEnglish: {
    type: DataTypes.STRING,
  },
  starRasi: {
    type: DataTypes.STRING,
  },
  profileCreatedFor: {
    type: DataTypes.STRING,
    defaultValue: 'Myself',
  },
  country: {
    type: DataTypes.STRING,
    defaultValue: 'India',
  },
  district: {
    type: DataTypes.STRING,
  },
  city: {
    type: DataTypes.STRING,
  },
}, {
  timestamps: true,
});

export default Profile;
