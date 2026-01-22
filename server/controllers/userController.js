import User from '../model/userModel.js'
import bcrypt from 'bcryptjs'
import { createAccessToken } from "../libs/jwt.js"


export const create = async(req, res) => {
    const { name, lastname, username, email, password, status} = req.body;

    try{
        const emailExist = await User.findOne({ email });
        if(emailExist) {
            return res.status(400).json(["El email ya se encuentra registrado"]);
        }

        const passwordHash = await bcrypt.hash(password,10)

        const newUser = new User({
            name,
            lastname,
            username,
            email,
            password: passwordHash,
            status,
        });
        const savedUser = await newUser.save();
        const token = await createAccessToken({ id: savedUser._id })
        res.cookie('token', token)
        res.status(201).json(savedUser);
    }catch(error){
        res.status(500).json({ errorMessage: error.message });
    }
};
export const getAllUsers = async(req, res) => {
    try {
        const usersData = await User.find();
        if(!usersData || usersData.length === 0){
            return res.status(404).json({ message: "No users found" });
        }
        res.status(201).json(usersData);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};
export const updateUser = async(req, res) => {
    try {
        const id = req.params.id;
        const userExists = await User.findById(id);
        if(!userExists){
            return res.status(409).json({ message: "User not found" });
        }
        const updateUser = await User.findByIdAndUpdate(id, req.body, {
            new: true,  
        });
        res.status(200).json(updateUser);
    } catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};
export const deleteUser = async(req, res) => {
    try{
        const id = req.params.id;
        const userExists = await User.findById(id);
        if(!userExists){
            return res.status(409).json({ message: "User not found" });
        }
        await User.findByIdAndDelete(id);
        res.status(200).json({ message: "User deleted successfully" });
    }catch (error) {
        res.status(500).json({ errorMessage: error.message });
    }
};