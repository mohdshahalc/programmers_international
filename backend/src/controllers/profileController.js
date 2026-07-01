import Profile from '../models/Profile.js';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// @desc    Get all profiles with search filters
// @route   GET /api/profiles
// @access  Public
export const getAllProfiles = async (req, res, next) => {
  try {
    const { 
      gender, 
      religion, 
      caste, 
      location, 
      maritalStatus, 
      age, 
      profession, 
      searchId 
    } = req.query;

    const query = {};

    // Filter by Search ID (partial or exact)
    if (searchId) {
      query.id = { $regex: searchId.trim(), $options: 'i' };
    } else {
      // Filter by Gender
      if (gender) {
        query.gender = gender;
      }

      // Filter by Religion
      if (religion) {
        query.religion = { $regex: religion, $options: 'i' };
      }

      // Filter by Caste
      if (caste && caste !== 'Open to all') {
        query.caste = { $regex: caste, $options: 'i' };
      }

      // Filter by Location (District, State, or City)
      if (location) {
        query.$or = [
          { location: { $regex: location, $options: 'i' } },
          { city: { $regex: location, $options: 'i' } },
          { district: { $regex: location, $options: 'i' } },
          { state: { $regex: location, $options: 'i' } }
        ];
      }

      // Filter by Marital Status
      if (maritalStatus) {
        query.maritalStatus = maritalStatus;
      }

      // Filter by Age Range (e.g. 18-25)
      if (age) {
        const [min, max] = age.split('-');
        if (min && max) {
          query.age = { $gte: parseInt(min, 10), $lte: parseInt(max, 10) };
        }
      }

      // Filter by Profession
      if (profession) {
        const profLower = profession.toLowerCase();
        if (profLower === 'engineer') {
          query.profession = { $regex: 'engineer', $options: 'i' };
        } else if (profLower === 'govt employee') {
          query.$or = [
            { profession: { $regex: 'govt', $options: 'i' } },
            { profession: { $regex: 'government', $options: 'i' } },
            { profession: { $regex: 'officer', $options: 'i' } }
          ];
        } else {
          query.profession = { $regex: profession, $options: 'i' };
        }
      }
    }

    // Exclude logged in user profile from search results if authenticated
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      try {
        const token = req.headers.authorization.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecret_key_bharath_marriage_2026');
        const user = await User.findById(decoded.id);
        if (user && user.profile) {
          query._id = { $ne: user.profile };
        }
      } catch (err) {
        console.error('Search auth exclusion error:', err.message);
      }
    }

    const profiles = await Profile.find(query);
    res.json(profiles);
  } catch (error) {
    next(error);
  }
};

// @desc    Get profile by ID
// @route   GET /api/profiles/:id
// @access  Public (sensitive details locked if not logged in, handled by controller/frontend)
export const getProfileById = async (req, res, next) => {
  try {
    const profile = await Profile.findOne({ id: req.params.id });

    if (profile) {
      res.json(profile);
    } else {
      res.status(404);
      throw new Error('Profile not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get highlighted profiles
// @route   GET /api/profiles/highlighted
// @access  Public
export const getHighlightedProfiles = async (req, res, next) => {
  try {
    const query = { premium: true };

    // Exclude logged in user profile from highlights if authenticated
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      try {
        const token = req.headers.authorization.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecret_key_bharath_marriage_2026');
        const user = await User.findById(decoded.id);
        if (user && user.profile) {
          query._id = { $ne: user.profile };
        }
      } catch (err) {
        console.error('Highlights auth exclusion error:', err.message);
      }
    }

    let profiles = await Profile.find(query).limit(8);
    
    if (profiles.length === 0) {
      const fallbackQuery = {};
      if (query._id) fallbackQuery._id = query._id;
      profiles = await Profile.find(fallbackQuery).limit(8);
    }
    
    res.json(profiles);
  } catch (error) {
    next(error);
  }
};

// @desc    Update my profile
// @route   PUT /api/profiles/me
// @access  Private
export const updateMyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user || !user.profile) {
      res.status(404);
      throw new Error('Profile not found for this user');
    }

    const profile = await Profile.findById(user.profile);

    if (profile) {
      // Update fields
      const fieldsToUpdate = [
        'name', 'age', 'height', 'heightCm', 'religion', 'caste', 'education', 
        'profession', 'location', 'image', 'gender', 'star', 'dob', 'tob', 
        'maritalStatus', 'employedIn', 'state', 'income', 'fathersName', 
        'fathersAge', 'fathersJob', 'mothersName', 'mothersAge', 'mothersJob', 
        'siblingDetails', 'birthTime', 'janmaSistaDasa', 'endDasa', 
        'dobMalayalam', 'dobEnglish', 'starRasi', 'profileCreatedFor', 
        'country', 'district', 'city'
      ];

      fieldsToUpdate.forEach(field => {
        if (req.body[field] !== undefined) {
          profile[field] = req.body[field];
        }
      });

      // Update age based on dob if it changes and is a date
      if (req.body.dob) {
        const birthYear = new Date(req.body.dob).getFullYear();
        if (!isNaN(birthYear)) {
          const currentYear = new Date().getFullYear();
          profile.age = currentYear - birthYear;
        }
      }

      profile.lastUpdated = 'Just now';

      const updatedProfile = await profile.save();
      res.json(updatedProfile);
    } else {
      res.status(404);
      throw new Error('Profile not found');
    }
  } catch (error) {
    next(error);
  }
};
