import React from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "../../lib/SupabaseClient";
import { NewsItem } from "../../admin/actions";
import { notFound } from "next/navigation";

export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const { data } = await supabase
        .from("newsdata")
        .select("name, full_data")
        .eq("id", id)
        .single();

    return {
        title: data?.name || "News Detail",
        description: data?.full_data?.description?.slice(0, 160) || "News detail page",
    };
}

export default async function NewsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const { data, error } = await supabase
        .from("newsdata")
        .select("*")
        .eq("id", id)
        .single();

    if (error || !data) notFound();
    const newsItem = data as NewsItem;

    return (
        <div className="min-h-screen bg-[#0a1f2e] text-white flex justify-center px-4 py-10">
            <div className="w-full max-w-3xl">
                {/* Back */}
                <Link
                    href="/"
                    className="inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors mb-8 group"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mr-2 group-hover:-translate-x-1 transition-transform"
                    >
                        <line x1="19" y1="12" x2="5" y2="12"></line>
                        <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    Back
                </Link>

                <article className="bg-[#0d2535] rounded-xl border border-cyan-500/20 shadow-xl overflow-hidden">
                    {/* Header */}
                    <div className="p-8">
                        <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-4 tracking-tight text-white">
                            {newsItem.name}
                        </h1>
                        {newsItem.full_data?.created_at && (
                            <p className="text-cyan-400 text-lg font-medium">
                                {new Date(newsItem.full_data.created_at).toLocaleDateString(undefined, {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                })}
                            </p>
                        )}
                    </div>

                    {/* Image */}
                    {newsItem.image_url && (
                        <div className="relative w-full h-[300px] md:h-[450px] bg-black/30 border-y border-cyan-500/10">
                            <Image
                                src={newsItem.image_url}
                                alt={newsItem.name}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                                priority
                            />
                        </div>
                    )}

                    {/* Body */}
                    <div className="p-8">
                        <div className="text-gray-300 leading-relaxed text-lg w-full">
                            {newsItem.full_data?.description?.split("\n")
                                .filter(para => para.trim() !== "")
                                .map((para, i) => (
                                    <p key={i} className="mb-6 last:mb-0">
                                        {para}
                                    </p>
                                ))
                            }
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
}
