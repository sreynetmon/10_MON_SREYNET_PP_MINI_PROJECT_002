export async function LoginService(request) {
    const user = {
        email: request.email,
        password: request.password,
    };
    try{
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BASE_url}/auths/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(user),
            },
        );
        const loggedUser = await res.json();
        if(loggedUser.error == "unauthorized"){
            throw new Error("User does not exit!");
        }
        return loggedUser;
    }catch(error){
        console.log("Error: ", error);
    }
    
}