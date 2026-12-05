import User from "../models/user.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const sign_up = async(req, res) => {
    try {
        const {name, email, password} = req.body;
        if(!name || !email || !password){
            return res.status(400).json({success: false, message: "Provide Info"});
        };
        const any_account = await User.count();
        if(any_account > 0){
            return res.status(400).json({success: false, message: 'Account exists'})
        };
        const hashed_password = await bcrypt.hash(password, 12);
        const new_account = await User.create({name, email, password: hashed_password});
        if(!new_account){
            return res.status(500).json({success: false, message: 'Failed to save account'});
        };
        return res.status(201).json({success: true, message: 'Account Created'});
    } catch (error) {
        console.error(`Error with creating an account ${error}`);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};

export const sign_in = async(req, res) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({success: false, message: 'Provide Info'});
        };
        const is_account = await User.findOne({where: {email: email}});
        if(!is_account){
            return res.status(404).json({success: false, message: 'Provide Actual Email'});
        };
        const is_password = await bcrypt.compare(password, is_account.password);
        if(!is_password){
            return res.status(400).json({success: false, message: 'Invalid Password'});
        };
        const token = jwt.sign({id: is_account.id, email: is_account.email}, process.env.JWT_SECRET, {expiresIn: '1h'});
        return res.status(200).json({success: true, message: 'Signed In', data: token});
    } catch (error) {
        console.error(`Error with signing in to dashboard ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};