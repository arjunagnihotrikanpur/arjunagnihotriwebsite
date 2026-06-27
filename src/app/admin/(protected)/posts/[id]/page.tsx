import { notFound } from "next/navigation";
import { getPostByIdAdmin } from "@/lib/posts";
import { updatePostAction, deletePostAction } from "@/app/actions/posts";
import { PostForm } from "@/components/admin/PostForm";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostByIdAdmin(id);

  if (!post) notFound();

  const boundUpdate = updatePostAction.bind(null, id);
  const boundDelete = deletePostAction.bind(null, id);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-paper">Edit Post</h1>
        <form action={boundDelete}>
          <button
            type="submit"
            className="mono-label border border-line px-4 py-2 text-muted hover:border-gold-dim hover:text-gold transition-colors"
          >
            Delete Post
          </button>
        </form>
      </div>
      <div className="mt-6 max-w-2xl">
        <PostForm action={boundUpdate} defaultValues={post} submitLabel="Save Changes" />
      </div>
    </div>
  );
}
