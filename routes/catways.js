const express = require('express');
const router = express.Router();
const controller = require('../controllers/catwayController');
const auth = require('../middlewares/auth');

router.get('/', auth, controller.getAll);
router.get('/:id', auth, controller.getByNumber);
router.post('/', auth, controller.create);
router.put('/:id', auth, controller.updateState);
router.delete('/:id', auth, controller.remove);

module.exports = router;