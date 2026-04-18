"use client";

import { useParams } from "next/navigation";
import { blogData } from "@/lib/blogs";

export default function BlogDetailPage() {
  const params = useParams<{ id: string }>();
  const selectedArticle = blogData.find((obj) => obj.id === params.id);

  return (
    <main className="max-w-5xl">
      <div className="border-b border-gray-200 p-8">
        <h1 className="text-3xl font-semibold my-1">
          {selectedArticle?.title}
        </h1>
        <p className="italic text-sm text-gray-600">
          {selectedArticle?.description}
        </p>
      </div>

      <div className="p-8">
        <p className="text-xl text-gray-600 italic">
          {selectedArticle?.content}
        </p>
      </div>
    </main>
  );
}
