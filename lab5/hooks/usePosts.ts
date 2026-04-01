import { useQuery } from "@tanstack/react-query";
import { fetchAllPosts } from "../api/index";

export function usePosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: fetchAllPosts,
  });
}
