import User from '../model/userModel.js'
import bcrypt from 'bcryptjs'
import { createAccessToken } from "../libs/jwt.js"
import jwt from 'jsonwebtoken'

export const login = async(req, res) => {
    const { username, password} = req.body;

    try{
        
        const userExist = await User.findOne({ username });
        if(!userExist){
            return res.status(401).json(['Usuario no encontrado']);
        }
        const isMatch = await bcrypt.compare(password,userExist.password);

        if(!isMatch){
            return res.status(401).json({ message: 'Contraseña incorrecta' });
        }
        const token = await createAccessToken({ id: userExist._id })
        res.cookie('token', token)
        res.status(201).json(userExist);
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}

export const logout = (req, res) => {
    res.cookie('token',"",{
        expires: new Date(0),
    });
    return res.sendStatus(200);
}
export const profile = async (req, res) => {

    const userExist = await User.findById(req.user.id)

    if(!userExist){
        return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    return res.json({
        id: userExist._id,
        name: userExist.name,
        lastname: userExist.lastname,
        user: userExist.username,
        email: userExist.email,
        createdAt: userExist.created_at,
        updatedAt: userExist.updated_at,
     })
}

export const verifyToken = async (req, res) => {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({ message: 'No hay token de autenticación' });
    }
    jwt.verify(token, process.env.JWT_SECRET, async (err, user)=> {
        if(err) return res.status(401).json({ message: "Error verifying token" });

        const userExist = await User.findById(user.id);
        if(!userExist) return res.status(404).json({ message: 'Usuario no encontrado, no Autorizado' });
        
        return res.json({
            id : userExist.id,
            name : userExist.name,
            lastname : userExist.lastname,
            username : userExist.username,
            email : userExist.email,
        })
    });
}