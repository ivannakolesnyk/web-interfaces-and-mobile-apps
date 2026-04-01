import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePost } from "../api/index";

export function useDeletePost() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deletePost(id),
    onSuccess: () => {
      client.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
