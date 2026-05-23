import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 bg-black text-white">

      <h1 className="font-bold text-xl">
        E-Commerce
      </h1>

      <div className="flex gap-4 items-center">

        <Link href="/login">
          <button className="bg-white text-black px-3 py-1 rounded">
            Login
          </button>
        </Link>

        <Link href="/signup">
          <button className="bg-white text-black px-3 py-1 rounded">
            Signup
          </button>
        </Link>

        <Link href="/dashboard">
          <button className="bg-gray-700 text-white px-3 py-1 rounded">
            Dashboard
          </button>
        </Link>

        <Link href="/deliveryman">
          <button className="bg-blue-500 text-white px-3 py-1 rounded">
            Deliveryman
          </button>
        </Link>

      </div>

    </nav>
  );
}