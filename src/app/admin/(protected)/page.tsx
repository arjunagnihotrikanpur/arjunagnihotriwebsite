import Link from "next/link";
import { getAllPostsAdmin, getRecentInquiriesAdmin } from "@/lib/posts";
import { firebaseConfigured } from "@/lib/firebase/admin";

export default async function AdminDashboardPage() {
  if (!firebaseConfigured) {
    return (
      <div className="border border-gold-dim bg-surface p-8">
        <p className="font-display text-xl font-bold text-paper">
          Firebase isn&apos;t fully configured
        </p>
        <p className="mt-2 text-sm text-muted">
          Set the FIREBASE_* environment variables on the server and redeploy.
        </p>
      </div>
    );
  }

  const [posts, inquiries] = await Promise.all([
    getAllPostsAdmin(),
    getRecentInquiriesAdmin(10),
  ]);

  return (
    <div className="space-y-12">
      <section>
        <h1 className="font-display text-2xl font-bold text-paper">Recent Inquiries</h1>
        <div className="mt-5 overflow-x-auto border border-line">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="px-4 py-3 font-normal">Name</th>
                <th className="px-4 py-3 font-normal">Contact</th>
                <th className="px-4 py-3 font-normal">Type</th>
                <th className="px-4 py-3 font-normal">Service</th>
                <th className="px-4 py-3 font-normal">City</th>
                <th className="px-4 py-3 font-normal">Budget</th>
                <th className="px-4 py-3 font-normal">Received</th>
              </tr>
            </thead>
            <tbody>
              {inquiries.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center text-muted">
                    No inquiries yet.
                  </td>
                </tr>
              )}
              {inquiries.map((inquiry) => (
                <tr key={inquiry.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 text-paper">{String(inquiry.name ?? "—")}</td>
                  <td className="px-4 py-3 text-muted">
                    {String(inquiry.email ?? "—")}
                    {inquiry.phone ? ` · ${String(inquiry.phone)}` : ""}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`mono-label ${
                        inquiry.leadType === "quick" ? "text-data-blue" : "text-gold"
                      }`}
                    >
                      {inquiry.leadType === "quick" ? "Quick" : "Full"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted">{String(inquiry.service ?? "—")}</td>
                  <td className="px-4 py-3 text-muted">{String(inquiry.city ?? "—")}</td>
                  <td className="px-4 py-3 text-muted">{String(inquiry.budget ?? "—")}</td>
                  <td className="px-4 py-3 text-muted">
                    {inquiry.createdAt
                      ? new Date(String(inquiry.createdAt)).toLocaleDateString("en-IN")
                      : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-paper">Blog Posts</h2>
          <Link
            href="/admin/posts/new"
            className="mono-label bg-gold px-5 py-2.5 text-ink hover:bg-gold-bright transition-colors"
          >
            New Post
          </Link>
        </div>
        <div className="mt-5 divide-y divide-line border border-line">
          {posts.length === 0 && (
            <p className="px-4 py-6 text-center text-sm text-muted">
              No posts yet. Create your first one.
            </p>
          )}
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/admin/posts/${post.id}`}
              className="flex items-center justify-between gap-4 px-4 py-4 hover:bg-surface transition-colors"
            >
              <div>
                <p className="text-sm font-medium text-paper">{post.title}</p>
                <p className="mt-1 text-xs text-muted">/blog/{post.slug}</p>
              </div>
              <span
                className={`mono-label shrink-0 ${
                  post.published ? "text-gold" : "text-muted"
                }`}
              >
                {post.published ? "Published" : "Draft"}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
