import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/admin-session";
import { Container } from "@/components/ui/Container";
import { LogoutButton } from "@/components/admin/LogoutButton";

// Never statically cache anything under /admin — every request must hit the
// real session check below, not a pre-rendered shell.
export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!verifySessionToken(token)) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-ink">
      <div className="border-b border-line">
        <Container className="flex h-16 items-center justify-between">
          <Link href="/admin" className="mono-label text-paper hover:text-gold">
            Admin Panel
          </Link>
          <nav className="flex items-center gap-6">
            <Link href="/admin" className="mono-label text-muted hover:text-paper">
              Dashboard
            </Link>
            <Link href="/admin/posts/new" className="mono-label text-muted hover:text-paper">
              New Post
            </Link>
            <LogoutButton />
          </nav>
        </Container>
      </div>
      <Container className="py-10">{children}</Container>
    </div>
  );
}
