import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "../api/index";

export function useAddPost() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: (title: string) => createPost(title),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
