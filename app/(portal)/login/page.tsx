import LoginForm from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string; org?: string }>;
}) {
  const { role, org } = await searchParams;
  const isAdmin = role?.startsWith("admin");
  const organization =
    role === "admin-bem" ? "Admin BEM Kampus" : org ? `Admin ${org}` : undefined;
  const unit =
    role === "admin-bem"
      ? "BEM Kampus"
      : role === "admin-hmj"
        ? org || "HMJ Teknologi Informasi"
        : isAdmin
          ? "BEM Kampus"
          : undefined;
  return <LoginForm role={isAdmin ? "admin" : "user"} organization={organization} unit={unit} />;
}
