import express from 'express';
import {
    registerUser,
    registerPharmacy,
    registerDeliveryMan,
    loginUser,
    loginPharmacy,
    loginDeliveryMan,
} from '../controllers/authController';

const router = express.Router();

router.post('/register/user', registerUser);
router.post('/register/pharmacy', registerPharmacy);
router.post('/register/delivery', registerDeliveryMan);

router.post('/login/user', loginUser);
router.post('/login/pharmacy', loginPharmacy);
router.post('/login/delivery', loginDeliveryMan);

export default router;
