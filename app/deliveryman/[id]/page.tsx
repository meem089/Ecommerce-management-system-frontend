"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/axios";
import Link from "next/link";

export default function DeliverymanDetailsPage() {
  const { id } = useParams();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // ================= ORDER FORM =================
  const [orderForm, setOrderForm] = useState({
    productName: "",
    customerName: "",
    status: "",
  });

  // ================= ZONE FORM =================
  const [zoneForm, setZoneForm] = useState({
    zoneName: "",
  });

  // ================= GET SINGLE DATA =================
  const fetchSingle = async () => {
    try {
      setLoading(true);

      const res = await api.get("/deliveryman/listall");

      const found = res.data.find((item: any) => item.id === id);

      setData(found || null);

    } catch (err) {
      console.log("DETAIL ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchSingle();
  }, [id]);

  // ================= ORDER INPUT =================
  const handleOrderChange = (e: any) => {
    setOrderForm({
      ...orderForm,
      [e.target.name]: e.target.value,
    });
  };

  // ================= ZONE INPUT =================
  const handleZoneChange = (e: any) => {
    setZoneForm({
      ...zoneForm,
      [e.target.name]: e.target.value,
    });
  };

  // ================= CREATE ORDER =================
  const handleOrderSubmit = async (e: any) => {
    e.preventDefault();

    try {
      await api.post(`/order/create/${id}`, orderForm);

      alert("Order Added Successfully");

      setOrderForm({
        productName: "",
        customerName: "",
        status: "",
      });

      fetchSingle();

    } catch (error) {
      console.log("ORDER ERROR:", error);
    }
  };

  // ================= CREATE + ASSIGN ZONE =================
  const handleZoneSubmit = async (e: any) => {
    e.preventDefault();

    try {

      // ================= CREATE ZONE =================
      const zoneResponse = await api.post("/zone/create", zoneForm);

      const createdZone = zoneResponse.data;

      // ================= ASSIGN ZONE =================
      await api.post("/deliveryman/assign-zone", {
        deliverymanId: id,
        zoneId: createdZone.id,
      });

      alert("Zone Added Successfully");

      setZoneForm({
        zoneName: "",
      });

      fetchSingle();

    } catch (error) {
      console.log("ZONE ERROR:", error);
    }
  };

  // ================= LOADING =================
  if (loading) {
    return <p className="p-10 text-black">Loading...</p>;
  }

  // ================= NOT FOUND =================
  if (!data) {
    return <p className="p-10 text-red-500">No Data Found</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="bg-white p-6 rounded shadow max-w-2xl mx-auto text-black">

        {/* ================= BACK BUTTON ================= */}
        <Link href="/deliveryman">
          <button className="mb-4 bg-black text-white px-4 py-2 rounded">
            ⬅ Back To Deliveryman
          </button>
        </Link>

        {/* ================= DELIVERYMAN DETAILS ================= */}
        <h1 className="text-2xl font-bold mb-4">
          Deliveryman Details
        </h1>

        <div className="space-y-1">
          <p><b>ID:</b> {data.id}</p>
          <p><b>Name:</b> {data.fullName}</p>
          <p><b>Email:</b> {data.email}</p>
          <p><b>Phone:</b> {data.phone}</p>
          <p><b>Gender:</b> {data.gender}</p>
          <p><b>Area:</b> {data.area}</p>
          <p><b>Status:</b> {data.status}</p>
        </div>

        {/* ================= ORDERS ================= */}
        <div className="mt-8">

          <h2 className="text-xl font-bold mb-3">
            Orders
          </h2>

          {data.orders?.length > 0 ? (
            data.orders.map((o: any, i: number) => (
              <div
                key={i}
                className="border p-3 mt-2 rounded bg-gray-50"
              >
                <p><b>Product:</b> {o.productName}</p>
                <p><b>Customer:</b> {o.customerName}</p>
                <p><b>Status:</b> {o.status}</p>
              </div>
            ))
          ) : (
            <p>No Orders</p>
          )}

          {/* ================= ADD ORDER FORM ================= */}
          <form
            onSubmit={handleOrderSubmit}
            className="mt-4 space-y-3 border p-4 rounded"
          >

            <h3 className="font-bold">
              Add Order
            </h3>

            <input
              type="text"
              name="productName"
              value={orderForm.productName}
              onChange={handleOrderChange}
              placeholder="Product Name"
              className="border p-2 w-full"
            />

            <input
              type="text"
              name="customerName"
              value={orderForm.customerName}
              onChange={handleOrderChange}
              placeholder="Customer Name"
              className="border p-2 w-full"
            />

            <select
              name="status"
              value={orderForm.status}
              onChange={handleOrderChange}
              className="border p-2 w-full"
            >
              <option value="">Select Status</option>
              <option value="pending">Pending</option>
              <option value="delivered">Delivered</option>
            </select>

            <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
              Submit Order
            </button>

          </form>

        </div>

        {/* ================= ZONES ================= */}
        <div className="mt-8">

          <h2 className="text-xl font-bold mb-3">
            Zones
          </h2>

          {data.zones?.length > 0 ? (
            data.zones.map((z: any, i: number) => (
              <span
                key={i}
                className="inline-block bg-gray-200 px-3 py-1 m-1 rounded"
              >
                {z.zoneName}
              </span>
            ))
          ) : (
            <p>No Zones</p>
          )}

          {/* ================= ADD ZONE FORM ================= */}
          <form
            onSubmit={handleZoneSubmit}
            className="mt-4 space-y-3 border p-4 rounded"
          >

            <h3 className="font-bold">
              Add Zone
            </h3>

            <input
              type="text"
              name="zoneName"
              value={zoneForm.zoneName}
              onChange={handleZoneChange}
              placeholder="Zone Name"
              className="border p-2 w-full"
            />

            <button className="bg-green-600 text-white px-4 py-2 rounded w-full">
              Submit Zone
            </button>

          </form>

        </div>

      </div>
    </div>
  );
}