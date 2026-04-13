import { auth } from "@/auth"

const headerToken = async () =>{
    const session = await auth();
    console.log("This is session in header: ",session?.user?.token);
    return{
        "Content-Type": "application/json",
        Authorization: `Bearer ${session?.user?.token}`,
    };
};
export default headerToken;