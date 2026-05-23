"use client";

import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="mb-10">
        <h1 className="text-4xl font-bold text-black">
          Dashboard
        </h1>

        <p className="text-gray-600 mt-2">
          Delivery Management System
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold text-black mb-3">
            Deliveryman CRUD
          </h2>

          <Link href="/deliveryman">
            <button className="bg-black text-white px-4 py-2 rounded">
              Open Page
            </button>
          </Link>

        </div>
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold text-black mb-3">
            Deliveryman Overview (SSR Rendered)
          </h2>

          <Link href="/deliveryman-ssr">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              View 
            </button>
          </Link>

        </div>

        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold text-black mb-3">
            Landing Page
          </h2>

          

          <Link href="/landing">
            <button className="bg-green-600 text-white px-4 py-2 rounded">
              Open Landing
            </button>
          </Link>

        </div>


        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold text-black mb-3">
            Home Page
          </h2>

           <Link href="/">
            <button className="bg-purple-600 text-white px-4 py-2 rounded">
              Go Home
            </button>
          </Link>

        </div>

  
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold text-black mb-3">
            Login Page
          </h2>

          <Link href="/login">
            <button className="bg-orange-500 text-white px-4 py-2 rounded">
              Login
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}