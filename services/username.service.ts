import { User } from "@/types/user";


export async function getUser(username : string) : Promise<User>{
    const response = await fetch(
        `https://api.github.com/users/${username}`
    )

    if (!response.ok) {
        if (response.status === 404){
            throw new Error("Usuario no encontrado");
        }
        throw new Error("Api no funciona");
    }
    
    return response.json()
}