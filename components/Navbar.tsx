import Link from "next/link";

export default function Navbar() {
  return (
    <header className="flex items-center bg-gray-300 py-2 border-b border-gray-400 justify-between px-7">
      <p>Logo</p>

      <nav className="flex items-center gap-5">
        <Link href="/blog">Blog</Link>
      </nav>
    </header>
  );
}
