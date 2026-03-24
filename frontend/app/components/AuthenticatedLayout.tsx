import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ClientLayout } from "./ClientLayout";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    redirect("/login");
  }

  return (
    <ClientLayout>
      {children}
    </ClientLayout>
  );
}
