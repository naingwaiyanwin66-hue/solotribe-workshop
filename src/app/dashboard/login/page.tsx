import { LoginForm } from "@/components/dashboard/LoginForm";
import { ensureGuestOnLoginPage } from "@/app/dashboard/login/actions";

export default async function DashboardLoginPage() {
  await ensureGuestOnLoginPage();
  return <LoginForm />;
}
