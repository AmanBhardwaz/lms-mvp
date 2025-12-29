import AuthGuard from "@/lib/authGuard";

export default function InstructorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthGuard>{children}</AuthGuard>;
}
