import { getPosts } from "@/lib/apiService";

export default async function page() {
  const data: any[] = await getPosts();

  return (
    <div>
      <ul>
        {data.map((post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
