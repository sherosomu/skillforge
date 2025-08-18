import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "../db.js";

export const register = async(req,res) =>{
    try{
        const {username,email,password} = req.body;

        const hashPassword = await bcrypt.hash(password,10);

        const result = await pool.query(
            `INSERT INTO users (username,email,password)
            VALUES ($1,$2,$3)
            RETURNING id,username,email`,
            [username, email, hashPassword]
        );
        res.status(201).json(result.rows[0]);
    }catch(err){
        res.status(500).json({error:err.message});
    }
};

export const login = async(req,res) =>{
    try{
        const {email,password} = req.body;
        const userResult = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );
        if(userResult.rows.length === 0){
            return res.status(401).json({error: "Invalid email or password"});
        }
        const user = userResult.rows[0];

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({error:"Invalid email or password"});
        }
        const token = jwt.sign(
            {id:user.id},
            process.env.JWT_SECRET,
            {expiresIn: "1d"}
        );

        res.json({
            token,
            user: {id:user.id, username:user.username,email:user.email},
        });
    }catch(err){
        res.status(500).json({error:err.message});
    }
};