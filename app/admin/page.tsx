
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
    const supabase = await createClient();

    const {
        data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
        redirect("/admin/login");
    }

    const { data: admin, error } = await supabase
        .from("portfolio_admins")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

    if (error || !admin) {
        redirect("/admin/login");
    }

    return <AdminDashboard email={user.email ?? ""} />;
}
