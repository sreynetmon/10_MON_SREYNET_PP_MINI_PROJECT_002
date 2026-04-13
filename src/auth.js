import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { LoginService } from "./service/AuthService";

export const {handlers, signIn, signOut, auth} = NextAuth({
    providers:[
        Credentials({
            name: "credentials",
            Credentials:{
                email: {},
                password: {},
            },
            authorize: async (Credentials) =>{
                try{
                    const user = await LoginService(Credentials);
                    // console.log("This is user in auth: ", user);
                    if(!user || !user.payload){
                        return null;
                    }
                    return user.payload;
                }catch(error){
                    console.error("Internal Auth Error: ", error);
                    return null;
                }
            },
        }),
    ],
    secret: process.env.BETTER_AUTH_SECRET,
    session:{
        strategy: "jwt",
    },
    pages:{
        signIn: "/login",
    },
    callbacks:{
        jwt: async ({token, user}) => {
            if(user){
                token.user = user;
            }
            // console.log("This is token: ", token);
            return token;
        },
        session: async ({session, token}) => {
            if(token && token.user){
                session.user = token.user;
            }
            // console.log("This is session: ", session);
            return session;
        },
    },
});