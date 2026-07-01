import jwt from 'jsonwebtoken';
import { Op } from 'sequelize';
import User from '../models/User.js';
import Profile from '../models/Profile.js';

// Helper to generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecret_key_bharath_marriage_2026', {
    expiresIn: '30d',
  });
};

// Helper to generate a new Profile ID (e.g. BKLH000000009)
const generateProfileId = async () => {
  try {
    const profiles = await Profile.findAll({ attributes: ['id'] });
    let maxIdNum = 8; // Default mock profiles count
    
    profiles.forEach(p => {
      if (p.id && p.id.startsWith('BKLH')) {
        const num = parseInt(p.id.replace('BKLH', ''), 10);
        if (!isNaN(num) && num > maxIdNum) {
          maxIdNum = num;
        }
      }
    });
    
    const nextNum = maxIdNum + 1;
    const padded = String(nextNum).padStart(9, '0');
    return `BKLH${padded}`;
  } catch (error) {
    const count = await Profile.count();
    const padded = String(count + 1).padStart(9, '0');
    return `BKLH${padded}`;
  }
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res, next) => {
  try {
    const { fullName, email, phone, lookingFor, community, dob, password } = req.body;

    if (!fullName || !phone || !password) {
      res.status(400);
      throw new Error('Please provide full name, phone number, and password');
    }

    // Check if user already exists
    let userExists = false;
    if (email) {
      const userByEmail = await User.findOne({ where: { email } });
      if (userByEmail) userExists = true;
    }
    const userByPhone = await User.findOne({ where: { phone } });
    if (userByPhone) userExists = true;

    if (userExists) {
      res.status(400);
      throw new Error('User already exists with this email or phone number');
    }

    // 1. Create Profile document first
    const profileId = await generateProfileId();
    const gender = lookingFor === 'Groom' ? 'Groom' : 'Bride'; // Normalise lookingFor to gender

    // Formulate a location and other details based on defaults
    const newProfile = await Profile.create({
      id: profileId,
      name: fullName,
      age: 25, // default
      gender: gender,
      religion: community || 'Hindu',
      phone: phone,
      email: email || '',
      verified: true,
      premium: false,
      memberSince: new Date().toLocaleString('en-US', { month: 'short', year: 'numeric' }),
      lastUpdated: 'Just now',
      location: 'Kochi', // Default
      state: 'Kerala, India',
      dob: dob || '',
      maritalStatus: 'Never Married',
      profileCreatedFor: 'Myself'
    });

    // 2. Create User document linking to the profile
    const user = await User.create({
      email: email || null,
      phone: phone,
      password: password,
      profileId: newProfile._id
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user._id),
        profile: {
          id: newProfile.id,
          name: newProfile.name,
          gender: newProfile.gender,
          religion: newProfile.religion,
          verified: newProfile.verified,
          premium: newProfile.premium
        }
      });
    } else {
      res.status(400);
      throw new Error('Invalid user data');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res, next) => {
  try {
    const { loginId, password } = req.body;

    if (!loginId || !password) {
      res.status(400);
      throw new Error('Please provide email/phone and password');
    }

    // Try finding by email or phone
    const user = await User.findOne({
      where: {
        [Op.or]: [
          { email: loginId.toLowerCase() },
          { phone: loginId }
        ]
      },
      include: [{ model: Profile, as: 'profile' }]
    });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user._id),
        profile: user.profile
      });
    } else {
      res.status(401);
      throw new Error('Invalid email, phone or password');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user._id, {
      attributes: { exclude: ['password'] },
      include: [{ model: Profile, as: 'profile' }]
    });
    if (user) {
      res.json(user);
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};
