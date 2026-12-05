const express = require('express');
const router = express.Router({ mergeParams: true });
const controller = require('../controllers/reservationController');
const auth = require('../middlewares/auth');

router.get('/', auth, controller.getAll);
router.get('/:idReservation', auth, controller.getById);
router.post('/', auth, controller.create);
router.put('/:idReservation', auth, controller.update);
router.delete('/:idReservation', auth, controller.remove);

module.exports = router;