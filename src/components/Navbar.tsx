import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-wider">Smart Health Hub</h1>
        <div className="space-x-6">
          <Link href="/" className="hover:underline hover:text-yellow-300">Home</Link>
          <Link href="#features" className="hover:underline hover:text-yellow-300">Features</Link>
          <Link href="#contact" className="hover:underline hover:text-yellow-300">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
