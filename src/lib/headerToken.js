import { auth } from "@/auth"

const headerToken = async () =>{
    const session = await auth();
    console.log("This is session in header: ",session?.user?.token);
    const headers ={
        "Content-Type": "application/json",
    }
    if(session?.user?.token){
        headers["Authorization"] = `Bearer ${session.user.token}`;
    }
    return headers;
};
export default headerToken;