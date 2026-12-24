
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setLoading(true);
        setError("");

        const supabase = createClient();

        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                throw error;
            }

            const { data: admin, error: adminError } = await supabase
                .from("portfolio_admins")
                .select("user_id")
                .eq("user_id", data.user.id)
                .maybeSingle();

            if (adminError || !admin) {
                await supabase.auth.signOut();
                throw new Error("You are not authorized as an administrator.");
            }

            router.replace("/admin");
            router.refresh();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Login failed."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="w-full max-w-md rounded-2xl border border-white/10 bg-[#20231f] p-8 shadow-2xl">
            <Link href="/" className="text-sm text-[#a5b49b] hover:text-white">
                ← Back to portfolio
            </Link>

            <div className="mt-10 mb-8">
                <p className="text-sm uppercase tracking-[0.25em] text-[#9aab8c]">
                    Private workspace
                </p>

                <h1 className="mt-3 text-4xl font-semibold tracking-tight">
                    Welcome back.
                </h1>

                <p className="mt-3 text-sm text-gray-400">
                    Sign in to manage your portfolio.
                </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
                <div>
                    <label htmlFor="email" className="mb-2 block text-sm">
                        Email address
                    </label>

                    <input
                        id="email"
                        type="email"
                        autoComplete="username"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="admin@example.com"
                        className="w-full rounded-lg border border-white/10 bg-[#171916] px-4 py-3 outline-none focus:border-[#9aab8c]"
                    />
                </div>

                <div>
                    <label htmlFor="password" className="mb-2 block text-sm">
                        Password
                    </label>

                    <input
                        id="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full rounded-lg border border-white/10 bg-[#171916] px-4 py-3 outline-none focus:border-[#9aab8c]"
                    />
                </div>

                {error && (
                    <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-[#a1b394] px-5 py-3 font-semibold text-[#171916] transition hover:bg-[#b8c7aa] disabled:opacity-50"
                >
                    {loading ? "Signing in..." : "Sign in to dashboard →"}
                </button>
            </form>

            <p className="mt-8 text-center text-xs text-gray-500">
                Authorized administrator access only.
            </p>
        </section >
    );
}
