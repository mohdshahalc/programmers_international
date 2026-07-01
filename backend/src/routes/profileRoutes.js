import express from 'express';
import {
  getAllProfiles,
  getProfileById,
  getHighlightedProfiles,
  updateMyProfile
} from '../controllers/profileController.js';
import protect from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getAllProfiles);
router.get('/highlighted', getHighlightedProfiles);
router.put('/me', protect, updateMyProfile);
router.get('/:id', getProfileById);

export default router;
