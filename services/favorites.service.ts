import { supabase } from '@/lib/supabase'
import type { Favorite } from '@/types/favorite'
import type { User } from '@/types/user'

export async function getFavorites(): Promise<Favorite[]>{
    const { data,error } = await supabase
        .from('favorites')
        .select('*')
        .order('created_at', { ascending: false })

    if(error){
        throw new Error(error.message)
    }

    return data
}

export async function addFavorite(user : User){
    const { error } = await supabase.from('favorites').insert([
        {
            github_username: user.login,
            github_name: user.name,
            avatar_url: user.avatar_url,
            bio: user.bio,
            public_repos: user.public_repos,
        },
    ])

    if(error){
        throw new Error(error.message)
    }
}

export async function removeFavorite(id : string) {
    const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('id', id)

    if(error){
        throw new Error(error.message)
    }
}