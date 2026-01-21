export interface Favorite {
  id: string
  github_username: string
  github_name: string | null
  avatar_url: string
  bio: string | null
  public_repos: number
  created_at: string
}
