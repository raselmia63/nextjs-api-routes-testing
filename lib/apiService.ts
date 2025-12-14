

export async function getPosts(){
    const res = await fetch(process.env.PLACEHOLDER_API_POSTS);
    const data = await res.json();
    return data;

}
