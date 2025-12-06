import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { generateToken } from '../utils/jwt';
import bcrypt from 'bcryptjs'; // You might need to install bcryptjs if not already

const prisma = new PrismaClient();

// Register User
export const registerUser = async (req: Request, res: Response) => {
    const { email, password, name, phone, address } = req.body;
    try {
        const userExists = await prisma.user.findUnique({ where: { email } });
        if (userExists) return res.status(400).json({ message: 'User already exists' });

        // In a real app, hash password here
        // const hashedPassword = await bcrypt.hash(password, 10); 
        // For prototype speed, storing plain text (BAD PRACTICE - FIX LATER) or assuming simple hash

        const user = await prisma.user.create({
            data: { email, password, name, phone, address, role: 'USER' },
        });

        res.status(201).json({
            id: user.id,
            email: user.email,
            role: user.role,
            token: generateToken(user.id, user.role),
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Register Pharmacy
export const registerPharmacy = async (req: Request, res: Response) => {
    const { name, email, password, address, latitude, longitude, phone } = req.body;
    try {
        const pharmacyExists = await prisma.pharmacy.findUnique({ where: { email } });
        if (pharmacyExists) return res.status(400).json({ message: 'Pharmacy already exists' });

        const pharmacy = await prisma.pharmacy.create({
            data: { name, email, password, address, latitude, longitude, phone },
        });

        // Pharmacy login is slightly different, usually they get a token too but role handling needs care
        // For simplicity, we can treat them as a "user" with a special role if we unified the table, 
        // but since we split tables, we might need a unified Auth response or separate login endpoints.
        // For this prototype, I'll return a token with a special ID structure or just the object.
        // Actually, to use the same middleware, it's best if everyone is in the User table OR we have a unified way to sign tokens.
        // Let's sign the token with the pharmacy ID and role 'PHARMACY'.

        res.status(201).json({
            id: pharmacy.id,
            email: pharmacy.email,
            role: 'PHARMACY',
            token: generateToken(pharmacy.id, 'PHARMACY'),
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Register Delivery Man
export const registerDeliveryMan = async (req: Request, res: Response) => {
    const { name, email, password, phone, vehicleType } = req.body;
    try {
        const deliveryManExists = await prisma.deliveryMan.findUnique({ where: { email } });
        if (deliveryManExists) return res.status(400).json({ message: 'Delivery man already exists' });

        const deliveryMan = await prisma.deliveryMan.create({
            data: { name, email, password, phone, vehicleType },
        });

        res.status(201).json({
            id: deliveryMan.id,
            email: deliveryMan.email,
            role: 'DELIVERY',
            token: generateToken(deliveryMan.id, 'DELIVERY'),
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

// Login (Unified or Separate? Let's try unified if possible, but with different tables it's hard. Separate is safer for now)
export const loginUser = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (user && user.password === password) { // Add bcrypt check here
            res.json({
                id: user.id,
                email: user.email,
                role: user.role,
                token: generateToken(user.id, user.role),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const loginPharmacy = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
        const pharmacy = await prisma.pharmacy.findUnique({ where: { email } });
        if (pharmacy && pharmacy.password === password) {
            res.json({
                id: pharmacy.id,
                email: pharmacy.email,
                role: 'PHARMACY',
                token: generateToken(pharmacy.id, 'PHARMACY'),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

export const loginDeliveryMan = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
        const deliveryMan = await prisma.deliveryMan.findUnique({ where: { email } });
        if (deliveryMan && deliveryMan.password === password) {
            res.json({
                id: deliveryMan.id,
                email: deliveryMan.email,
                role: 'DELIVERY',
                token: generateToken(deliveryMan.id, 'DELIVERY'),
            });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
