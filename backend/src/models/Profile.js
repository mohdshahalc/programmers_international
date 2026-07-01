import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  height: {
    type: String
  },
  heightCm: {
    type: Number
  },
  religion: {
    type: String
  },
  caste: {
    type: String
  },
  education: {
    type: String
  },
  profession: {
    type: String
  },
  location: {
    type: String
  },
  image: {
    type: String
  },
  verified: {
    type: Boolean,
    default: true
  },
  premium: {
    type: Boolean,
    default: false
  },
  gender: {
    type: String,
    enum: ['Bride', 'Groom'],
    required: true
  },
  star: {
    type: String
  },
  dob: {
    type: String
  },
  tob: {
    type: String
  },
  maritalStatus: {
    type: String,
    default: 'Never Married'
  },
  memberSince: {
    type: String,
    default: 'Jan 2024'
  },
  lastUpdated: {
    type: String,
    default: '2d ago'
  },
  employedIn: {
    type: String,
    default: 'India'
  },
  state: {
    type: String
  },
  income: {
    type: String
  },
  fathersName: {
    type: String
  },
  fathersAge: {
    type: String
  },
  fathersJob: {
    type: String
  },
  mothersName: {
    type: String
  },
  mothersAge: {
    type: String
  },
  mothersJob: {
    type: String
  },
  siblingDetails: {
    type: String
  },
  birthTime: {
    type: String
  },
  janmaSistaDasa: {
    type: String
  },
  endDasa: {
    type: String
  },
  dobMalayalam: {
    type: String
  },
  dobEnglish: {
    type: String
  },
  starRasi: {
    type: String
  },
  profileCreatedFor: {
    type: String,
    default: 'Myself'
  },
  country: {
    type: String,
    default: 'India'
  },
  district: {
    type: String
  },
  city: {
    type: String
  }
}, {
  timestamps: true
});

const Profile = mongoose.model('Profile', profileSchema);

export default Profile;
