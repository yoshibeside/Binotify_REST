import Zod from "../lib/zod"
import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import CryptoJS from "crypto-js";
import JWTLib from "lib/jwt";



class Auth{
    _req: Request<{}, {}, any>;
    _res: Response;

    prisma: PrismaClient;

    constructor(req: Request<{}, {}, any>, res: Response) {
    this._req = req;
    this._res = res;
    this.prisma = new PrismaClient();
    }

    async register(): Promise<void> {
        type RegisBodyRequest = {
            username : string; 
            name : string;
            email : string;
            password: string;
          };
        
        const body: RegisBodyRequest = this._req.body;
        const resultValid = Zod.validatingRegis(body)
        
        const { username, name, email, password } = body;
        console.log(username)
        if(!resultValid.success) throw new Error(resultValid.error.message)

        const usernameExist = await this.prisma.user.findUnique ({
            where: {
                username: body.username
            }
        })
        // if username has been used
        if(usernameExist) throw new Error("username already exist")
        // username not been used create user in database
        const user = await this.prisma.user.create({
            data: {
                username,
                name,
                password: CryptoJS.SHA256(password).toString(),
                email,
                isAdmin:false,
            }
        })

        this._res.json({
            isError: false,
            message: "Register Success",
            data: user.username
        })
                
    }

    async login() { 

        type LoginBodyRequest = {
            username: string;
            password: string;
          };

        const body: LoginBodyRequest = this._req.body;
        // const resultValid = Zod.validatingLogin(body)
        const {username, password} = body;

        // if(!resultValid.success) throw new Error("Error")

        const validating = await this.prisma.user.findUnique({
            where: {
                username:username
            }
        })
        
        if(!validating) throw new Error("username not found")
        
        if(CryptoJS.SHA256(password).toString() !== validating.password) {
            this._res.json({
                isError: true,
                message: "Login Failed",
                data: validating.username
            })
        }
        else {
            const token = JWTLib.makeToken({ id: validating.id, username: validating.username })
            this._res.json({
            isError: false,
            message: "Login Success",
            data: {token: token}
        })
        }

        
    }

}

export default Auth;