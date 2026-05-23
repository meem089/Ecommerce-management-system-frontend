"use client";
import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { z } from "zod";
import Link from "next/link";

const schema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  gender: z.string().min(1),
  phone: z.string().min(10),
  area: z.string().min(2),
  status: z.string().min(1),
});

export default function DeliverymanPage() {
  const [list, setList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    gender: "",
    phone: "",
    area: "",
    status: "",
  });

  // ================= GET =================
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get("/deliveryman/listall");
      setList(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.log("GET ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ================= INPUT =================
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= POST =================
  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const result = schema.safeParse(form);
    if (!result.success) {
      alert("Validation Error");
      return;
    }

    try {
      await api.post("/deliveryman/create", {
        ...form,
        phone: Number(form.phone),
      });

      fetchData();

      setForm({
        fullName: "",
        email: "",
        password: "",
        gender: "",
        phone: "",
        area: "",
        status: "",
      });
    } catch (error) {
      console.log("POST ERROR:", error);
    }
  };

  // ================= PATCH =================
  const handlePatch = async (id: string) => {
    const phone = prompt("Enter new phone number");
    if (!phone) return;

    try {
      await api.patch(`/deliveryman/update-phone/${id}`, {
        phone: Number(phone),
      });

      fetchData();
    } catch (error) {
      console.log("PATCH ERROR:", error);
    }
  };

  // ================= PUT =================
  const handlePut = async (id: string) => {
    const data = {
      fullName: prompt("Full Name") || "",
      email: prompt("Email") || "",
      password: prompt("Password") || "",
      gender: prompt("Gender (male/female)") || "",
      phone: Number(prompt("Phone") || 0),
      area: prompt("Area") || "",
      status: prompt("Status") || "",
    };

    try {
      await api.put(`/deliveryman/update/${id}`, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      fetchData();
    } catch (error) {
      console.log("PUT ERROR:", error);
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/deliveryman/delete/${id}`);
      fetchData();
    } catch (error) {
      console.log("DELETE ERROR:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="grid grid-cols-2 gap-10">

        {/* ================= POST FORM ================= */}
        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-xl font-bold mb-4 text-black">
            POST CREATE 
          </h2>

          <form onSubmit={handleSubmit} className="space-y-3">

            <input name="fullName" value={form.fullName} onChange={handleChange} placeholder="Full Name" className="border p-2 w-full text-black" />

            <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border p-2 w-full text-black" />

            <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" className="border p-2 w-full text-black" />

            <select name="gender" value={form.gender} onChange={handleChange} className="border p-2 w-full text-black">
              <option value="">Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>

            <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="border p-2 w-full text-black" />

            <input name="area" value={form.area} onChange={handleChange} placeholder="Area" className="border p-2 w-full text-black" />

            <select name="status" value={form.status} onChange={handleChange} className="border p-2 w-full text-black">
              <option value="">Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

            <button className="bg-black text-white w-full p-2">
              POST CREATE
            </button>

          </form>
        </div>

        {/* ================= GET LIST ================= */}
        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-xl font-bold mb-4 text-black">
            GET REQUEST 
          </h2>

          {loading ? (
            <p className="text-black">Loading...</p>
          ) : list.length === 0 ? (
            <p className="text-gray-500">No Data Found</p>
          ) : (
            list.map((d, i) => (
              <div key={i} className="border p-4 mb-3 rounded bg-white text-black">

                <p className="font-bold text-lg">{d.fullName}</p>
                <p>📧 {d.email}</p>
                <p>📱 {d.phone}</p>

                <p className="text-sm text-gray-600">
                  {d.gender} | {d.area} | {d.status}
                </p>

                {/* ================= DYNAMIC ROUTE ================= */}
                <div className="mt-2">
                  <Link href={`/deliveryman/${d.id}`}>
                    <button className="bg-gray-700 text-white px-3 py-1 rounded">
                      View Details
                    </button>
                  </Link>
                </div>

                {/* ================= ACTION BUTTONS ================= */}
                <div className="flex gap-2 mt-3">

                  <button
                    onClick={() => handlePatch(d.id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    PATCH
                  </button>

                  <button
                    onClick={() => handlePut(d.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    PUT
                  </button>

                  <button
                    onClick={() => handleDelete(d.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    DELETE
                  </button>

                </div>

              </div>
            ))
          )}
          <div className="flex gap-3 mb-4">

  <Link href="/dashboard">
    <button className="bg-gray-800 text-white px-3 py-1 rounded">
      ⬅ Back to Dashboard
    </button>
  </Link>

  <Link href="/">
    <button className="bg-gray-500 text-white px-3 py-1 rounded">
      Home
    </button>
  </Link>

</div>

        </div>

      </div>
    </div>
  );
}