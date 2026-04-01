import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchPosts } from "../api/index";

const PAGE_SIZE = 15;

export function useInfinitePosts() {
  return useInfiniteQuery({
    queryKey: ["posts-infinite"],
    queryFn: ({ pageParam }) => fetchPosts(pageParam, PAGE_SIZE),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === PAGE_SIZE ? allPages.length + 1 : undefined,
  });
}
