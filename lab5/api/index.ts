import axios from "axios";

const client = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export const fetchAllPosts = async (): Promise<Post[]> => {
  const { data } = await client.get<Post[]>("/posts");
  return data;
};

export const fetchPosts = async (
  page: number,
  limit: number,
): Promise<Post[]> => {
  const { data } = await client.get<Post[]>("/posts", {
    params: { _page: page, _limit: limit },
  });
  return data;
};

export const createPost = async (title: string): Promise<Post> => {
  const { data } = await client.post<Post>("/posts", {
    title,
    body: "",
    userId: 1,
  });
  return data;
};

export const deletePost = async (id: number): Promise<void> => {
  await client.delete(`/posts/${id}`);
};
