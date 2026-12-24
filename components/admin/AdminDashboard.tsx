
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const navigation = [
    { name: "Overview", icon: "◫" },
    { name: "Profile", icon: "◉" },
    { name: "Projects", icon: "▣" },
    { name: "Skills", icon: "◇" },
    { name: "Education", icon: "▤" },
    { name: "Experience", icon: "◷" },
    { name: "Certificates", icon: "✧" },
    { name: "Messages", icon: "✉" },
    { name: "Settings", icon: "⚙" },
];

type ProfileForm = {
    full_name: string;
    role: string;
    headline: string;
    bio: string;
    location: string;
    email: string;
    phone: string;
    profile_image: string;
    resume_url: string;
    availability: string;
};

const emptyProfile: ProfileForm = {
    full_name: "",
    role: "",
    headline: "",
    bio: "",
    location: "",
    email: "",
    phone: "",
    profile_image: "",
    resume_url: "",
    availability: "",
};

const inputClass =
    "admin-field mt-2 w-full rounded-xl border border-white/10 bg-[#171b18] px-4 py-3.5 text-sm text-[#f1f0e9] outline-none transition placeholder:text-gray-600 focus:border-[#a1b394] focus:ring-2 focus:ring-[#a1b394]/10";

const labelClass = "block text-sm font-medium text-gray-300";

export default function AdminDashboard({ email }: { email: string }) {
    const router = useRouter();
    const supabase = createClient();

    const [active, setActive] = useState("Overview");
    const [loading, setLoading] = useState(false);
    const [profileLoading, setProfileLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [profile, setProfile] = useState<ProfileForm>(emptyProfile);

    useEffect(() => {
        if (active !== "Profile") return;

        let cancelled = false;

        async function loadProfile() {
            setProfileLoading(true);
            setError("");
            setMessage("");

            const { data, error: fetchError } = await supabase
                .from("profiles")
                .select(
                    "full_name, role, headline, bio, location, email, phone, profile_image, resume_url, availability"
                )
                .eq("id", true)
                .maybeSingle();

            if (cancelled) return;

            if (fetchError) {
                setError(fetchError.message);
            } else if (!data) {
                setError("Profile record not found. Please check your profiles table.");
            } else {
                setProfile({
                    full_name: data.full_name ?? "",
                    role: data.role ?? "",
                    headline: data.headline ?? "",
                    bio: data.bio ?? "",
                    location: data.location ?? "",
                    email: data.email ?? "",
                    phone: data.phone ?? "",
                    profile_image: data.profile_image ?? "",
                    resume_url: data.resume_url ?? "",
                    availability: data.availability ?? "",
                });
            }

            setProfileLoading(false);
        }

        loadProfile();

        return () => {
            cancelled = true;
        };
    }, [active]);

    function updateField(field: keyof ProfileForm, value: string) {
        setProfile((previous) => ({ ...previous, [field]: value }));
    }

    async function uploadFile(file: File, type: "image" | "resume") {
        setUploading(type);
        setError("");
        setMessage("");

        try {
            if (type === "image" && !file.type.startsWith("image/")) {
                throw new Error("Please select an image file.");
            }

            if (type === "resume" && file.type !== "application/pdf") {
                throw new Error("Please select a PDF file.");
            }

            if (file.size > 10 * 1024 * 1024) {
                throw new Error("File size must be less than 10 MB.");
            }

            const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
            const filePath = `${type}/${Date.now()}-${safeName}`;

            const { error: uploadError } = await supabase.storage
                .from("portfolio-assets")
                .upload(filePath, file, { cacheControl: "3600", upsert: false });

            if (uploadError) throw uploadError;

            const { data } = supabase.storage
                .from("portfolio-assets")
                .getPublicUrl(filePath);

            updateField(
                type === "image" ? "profile_image" : "resume_url",
                data.publicUrl
            );

            setMessage("Upload successful. Save your profile to apply the change.");
        } catch (uploadError) {
            setError(
                uploadError instanceof Error
                    ? uploadError.message
                    : "File upload failed."
            );
        } finally {
            setUploading("");
        }
    }

    async function saveProfile(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSaving(true);
        setError("");
        setMessage("");

        try {
            const { data, error: saveError } = await supabase
                .from("profiles")
                .update({
                    ...profile,
                    updated_at: new Date().toISOString(),
                })
                .eq("id", true)
                .select("id");

            if (saveError) throw saveError;
            if (!data?.length) {
                throw new Error(
                    "No profile was updated. Check the profile record and admin permissions."
                );
            }

            setMessage("Your profile has been saved successfully.");
        } catch (saveError) {
            setError(
                saveError instanceof Error ? saveError.message : "Profile save failed."
            );
        } finally {
            setSaving(false);
        }
    }

    async function logout() {
        setLoading(true);
        await supabase.auth.signOut();
        router.replace("/admin/login");
        router.refresh();
    }

    return (
        <main className="admin-root min-h-screen bg-[#171b18] text-[#f1f0e9] md:flex">
            <aside className="flex w-full shrink-0 flex-col border-b border-white/10 bg-[#202520] p-5 md:sticky md:top-0 md:h-screen md:w-[260px] md:border-b-0 md:border-r md:p-6">
                <Link href="/" className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#a1b394] text-lg font-bold text-[#171b18]">
                        MP
                    </span>
                    <span>
                        <span className="block text-sm font-semibold tracking-wide">MALSHA</span>
                        <span className="text-[10px] tracking-[0.2em] text-gray-500">ADMIN WORKSPACE</span>
                    </span>
                </Link>

                <div className="mb-3 mt-9 text-[10px] font-semibold tracking-[0.22em] text-gray-500">
                    WORKSPACE
                </div>

                <nav className="grid grid-cols-2 gap-1.5 md:grid-cols-1">
                    {navigation.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => {
                                setActive(item.name);
                                setError("");
                                setMessage("");
                            }}
                            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${active === item.name
                                ? "bg-[#a1b394] font-semibold text-[#171b18]"
                                : "text-gray-400 hover:bg-white/5 hover:text-white"
                                }`}
                        >
                            <span className="w-5 text-center">{item.icon}</span>
                            {item.name}
                            {active === item.name && (
                                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#40513b]" />
                            )}
                        </button>
                    ))}
                </nav>

                <div className="mt-auto hidden border-t border-white/10 pt-5 md:block">
                    <p className="mb-3 truncate text-xs text-gray-500">{email}</p>
                    <button
                        onClick={logout}
                        disabled={loading}
                        className="w-full rounded-xl px-4 py-2.5 text-left text-sm text-red-400 hover:bg-red-400/10"
                    >
                        {loading ? "Signing out..." : "↪ Sign out"}
                    </button>
                </div>
            </aside>

            <section className="min-w-0 flex-1">
                <header className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#171b18]/95 px-5 py-4 backdrop-blur md:px-10">
                    <div>
                        <p className="text-[10px] font-semibold tracking-[0.22em] text-[#a1b394]">
                            PORTFOLIO MANAGEMENT
                        </p>
                        <p className="mt-1 text-sm text-gray-400">
                            {active === "Overview" ? "Welcome to your workspace" : active}
                        </p>
                    </div>
                    <a
                        href="/"
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl border border-white/10 px-4 py-2.5 text-xs text-gray-300 hover:border-[#a1b394]/50"
                    >
                        View website ↗
                    </a>
                </header>

                <div className="mx-auto w-full max-w-6xl px-5 py-8 md:px-10 md:py-10">
                    {active === "Overview" && (
                        <>
                            <div className="mb-8">
                                <h1 className="text-3xl font-semibold md:text-4xl">Good to see you.</h1>
                                <p className="mt-2 text-sm text-gray-500">
                                    Manage your portfolio content from one place.
                                </p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                                {[
                                    ["01", "Profile", "Personal information"],
                                    ["02", "Projects", "Showcase your work"],
                                    ["03", "Skills", "Your technologies"],
                                    ["04", "Messages", "Contact enquiries"],
                                ].map(([number, label, description]) => (
                                    <button
                                        key={label}
                                        onClick={() => setActive(label)}
                                        className="rounded-2xl border border-white/10 bg-[#202520] p-5 text-left transition hover:border-[#a1b394]/40"
                                    >
                                        <span className="text-3xl font-semibold text-[#a1b394]">{number}</span>
                                        <p className="mt-5 font-medium">{label}</p>
                                        <p className="mt-1 text-xs text-gray-500">{description}</p>
                                    </button>
                                ))}
                            </div>

                            <div className="mt-6 rounded-2xl border border-white/10 bg-[#202520] p-6 md:p-8">
                                <p className="text-xs font-semibold tracking-[0.2em] text-[#a1b394]">GET STARTED</p>
                                <h2 className="mt-3 text-xl font-semibold">Keep your portfolio up to date.</h2>
                                <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                                    Update your profile, showcase your latest projects and keep your professional information current.
                                </p>
                                <button
                                    onClick={() => setActive("Profile")}
                                    className="mt-5 rounded-xl bg-[#a1b394] px-5 py-3 text-sm font-semibold text-[#171b18] hover:bg-[#b8c5ad]"
                                >
                                    Edit my profile →
                                </button>
                            </div>
                        </>
                    )}

                    {active === "Profile" && (
                        <>
                            <div className="mb-8">
                                <p className="text-xs font-semibold tracking-[0.2em] text-[#a1b394]">
                                    PERSONAL INFORMATION
                                </p>
                                <h1 className="mt-2 text-3xl font-semibold">Edit Profile</h1>
                                <p className="mt-2 text-sm text-gray-500">
                                    Manage the information visitors see on your portfolio.
                                </p>
                            </div>

                            {profileLoading ? (
                                <div className="rounded-2xl border border-white/10 bg-[#202520] p-10 text-center text-sm text-gray-400">
                                    Loading your profile...
                                </div>
                            ) : (
                                <form onSubmit={saveProfile} className="space-y-6">
                                    <div className="rounded-2xl border border-white/10 bg-[#202520] p-5 md:p-7">
                                        <h2 className="text-lg font-semibold">Basic details</h2>
                                        <p className="mb-6 mt-1 text-xs text-gray-500">
                                            Your name and professional identity.
                                        </p>
                                        <div className="grid gap-5 md:grid-cols-2">
                                            <label className={labelClass}>Full name
                                                <input className={inputClass} value={profile.full_name} onChange={(e) => updateField("full_name", e.target.value)} required placeholder="Your full name" />
                                            </label>
                                            <label className={labelClass}>Professional role
                                                <input className={inputClass} value={profile.role} onChange={(e) => updateField("role", e.target.value)} placeholder="e.g. Software Engineer" />
                                            </label>
                                            <label className={labelClass}>Professional headline
                                                <input className={inputClass} value={profile.headline} onChange={(e) => updateField("headline", e.target.value)} placeholder="A short introduction" />
                                            </label>
                                            <label className={labelClass}>Location
                                                <input className={inputClass} value={profile.location} onChange={(e) => updateField("location", e.target.value)} placeholder="e.g. Sri Lanka" />
                                            </label>
                                        </div>
                                    </div>

                                    <div className="rounded-2xl border border-white/10 bg-[#202520] p-5 md:p-7">
                                        <h2 className="text-lg font-semibold">Contact details</h2>
                                        <p className="mb-6 mt-1 text-xs text-gray-500">
                                            How potential clients and employers can reach you.
                                        </p>
                                        <div className="grid gap-5 md:grid-cols-2">
                                            <label className={labelClass}>Email address
                                                <input type="email" className={inputClass} value={profile.email} onChange={(e) => updateField("email", e.target.value)} placeholder="you@example.com" />
                                            </label>
                                            <label className={labelClass}>Phone number
                                                <input type="tel" className={inputClass} value={profile.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="+94..." />
                                            </label>
                                            <label className={`${labelClass} md:col-span-2`}>Availability
                                                <input className={inputClass} value={profile.availability} onChange={(e) => updateField("availability", e.target.value)} placeholder="e.g. Open to opportunities" />
                                            </label>
                                        </div>
                                    </div>

                                    <div className="rounded-2xl border border-white/10 bg-[#202520] p-5 md:p-7">
                                        <h2 className="text-lg font-semibold">About me</h2>
                                        <p className="mb-6 mt-1 text-xs text-gray-500">
                                            Tell visitors about your background and experience.
                                        </p>
                                        <label className={labelClass}>Biography
                                            <textarea rows={7} className={inputClass} value={profile.bio} onChange={(e) => updateField("bio", e.target.value)} placeholder="Write a short introduction about yourself..." />
                                        </label>
                                    </div>

                                    <div className="rounded-2xl border border-white/10 bg-[#202520] p-5 md:p-7">
                                        <h2 className="text-lg font-semibold">Images & documents</h2>
                                        <p className="mb-6 mt-1 text-xs text-gray-500">
                                            Upload your profile photograph and resume.
                                        </p>
                                        <div className="grid gap-6 md:grid-cols-2">
                                            <div className="rounded-xl border border-dashed border-white/15 bg-[#171b18] p-5">
                                                <p className="text-sm font-medium">Profile photograph</p>
                                                <p className="mt-1 text-xs text-gray-500">PNG, JPG, WEBP or SVG · Max 10 MB</p>
                                                {profile.profile_image && (
                                                    <img src={profile.profile_image} alt="Profile preview" className="mt-4 h-24 w-24 rounded-xl border border-white/10 object-cover" />
                                                )}
                                                <label className="mt-4 inline-flex cursor-pointer rounded-lg bg-[#333b32] px-4 py-2.5 text-xs font-medium text-[#d6e0ce] hover:bg-[#414d3e]">
                                                    {uploading === "image" ? "Uploading..." : "Choose image"}
                                                    <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" className="hidden" disabled={uploading !== ""} onChange={(e) => { const file = e.target.files?.[0]; if (file) void uploadFile(file, "image"); e.target.value = ""; }} />
                                                </label>
                                            </div>

                                            <div className="rounded-xl border border-dashed border-white/15 bg-[#171b18] p-5">
                                                <p className="text-sm font-medium">Resume / CV</p>
                                                <p className="mt-1 text-xs text-gray-500">PDF document only · Max 10 MB</p>
                                                {profile.resume_url && (
                                                    <a href={profile.resume_url} target="_blank" rel="noreferrer" className="mt-4 inline-block text-xs text-[#a1b394] underline">View current resume ↗</a>
                                                )}
                                                <label className="mt-4 inline-flex cursor-pointer rounded-lg bg-[#333b32] px-4 py-2.5 text-xs font-medium text-[#d6e0ce] hover:bg-[#414d3e]">
                                                    {uploading === "resume" ? "Uploading..." : "Choose PDF"}
                                                    <input type="file" accept="application/pdf" className="hidden" disabled={uploading !== ""} onChange={(e) => { const file = e.target.files?.[0]; if (file) void uploadFile(file, "resume"); e.target.value = ""; }} />
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    {error && <div role="alert" className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">{error}</div>}
                                    {message && <div role="status" className="rounded-xl border border-[#a1b394]/20 bg-[#a1b394]/10 p-4 text-sm text-[#b8c5ad]">{message}</div>}

                                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#202520] p-5 md:px-7">
                                        <p className="text-xs text-gray-500">Remember to save your changes.</p>
                                        <div className="flex gap-3">
                                            <button type="button" onClick={() => setActive("Overview")} className="rounded-xl border border-white/10 px-5 py-3 text-sm text-gray-300 hover:bg-white/5">Cancel</button>
                                            <button type="submit" disabled={saving || uploading !== ""} className="rounded-xl bg-[#a1b394] px-6 py-3 text-sm font-semibold text-[#171b18] hover:bg-[#b8c5ad] disabled:opacity-50">
                                                {saving ? "Saving changes..." : "Save changes"}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            )}
                        </>
                    )}

                    {!["Overview", "Profile"].includes(active) && (
                        <div className="rounded-2xl border border-white/10 bg-[#202520] p-8 md:p-10">
                            <p className="text-xs font-semibold tracking-[0.2em] text-[#a1b394]">WORKSPACE</p>
                            <h1 className="mt-3 text-3xl font-semibold">{active}</h1>
                            <p className="mt-3 max-w-lg text-sm leading-6 text-gray-500">
                                The {active.toLowerCase()} management section is not available yet. It will be connected to your portfolio database in the next development stage.
                            </p>
                        </div>
                    )}

                    <footer className="mt-10 border-t border-white/10 pt-5 text-center text-[11px] text-gray-600">
                        © {new Date().getFullYear()} Malsha Prabhasara · Portfolio Admin
                    </footer>

                    <button onClick={logout} disabled={loading} className="mt-5 w-full rounded-xl border border-red-500/20 px-4 py-3 text-sm text-red-400 md:hidden">
                        {loading ? "Signing out..." : "↪ Sign out"}
                    </button>
                </div>
            </section>
        </main >
    );
}
