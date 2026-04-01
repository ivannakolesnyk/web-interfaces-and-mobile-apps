import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PostListScreen } from "./screens/PostListScreen";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PostListScreen />
    </QueryClientProvider>
  );
}
