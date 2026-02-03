const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');
const { updateProfileValidation } = require('../middleware/validation.middleware');

// All routes are protected
router.use(protect);

router.route('/me')
  .get(userController.getProfile)
  .put(updateProfileValidation, userController.updateProfile)
  .delete(userController.deleteAccount);

module.exports = router;
