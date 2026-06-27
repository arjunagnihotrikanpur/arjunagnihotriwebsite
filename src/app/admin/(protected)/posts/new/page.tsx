import { PostForm } from "@/components/admin/PostForm";
import { createPostAction } from "@/app/actions/posts";

export default function NewPostPage() {
  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-paper">New Post</h1>
      <div className="mt-6 max-w-2xl">
        <PostForm action={createPostAction} submitLabel="Create Post" />
      </div>
    </div>
  );
}
