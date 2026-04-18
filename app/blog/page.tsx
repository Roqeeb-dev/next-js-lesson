"use client";

import { blogData } from "@/lib/blogs";
import { useRouter } from "next/navigation";

export default function Blog() {
  const router = useRouter();

  return (
    <main className="w-4xl mx-auto p-6">
      <section>
        <h1 className="text-6xl text-center font-bold my-4">Blog Title</h1>
        <p className="text-gray-600 text-center italic">
          Enjoy reading these boring blogs
        </p>
      </section>

      {/* Blog section */}
      <section className="">
        {blogData.map((blog) => (
          <article
            key={blog.id}
            className="my-3 py-2 px-4 border border-gray-300 rounded-md flex items-center justify-between hover:bg-gray-100"
          >
            <div>
              <h2 className="my-1 text-xl">{blog.title}</h2>
              <p className="text-gray-400 text-sm italic">{blog.description}</p>
            </div>

            <button
              onClick={() => router.push(`/blog/${blog.id}`)}
              className="bg-black text-white font-medium rounded-md text-sm p-2"
            >
              View Content
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}
