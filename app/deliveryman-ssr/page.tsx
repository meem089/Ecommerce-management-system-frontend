import axios from "axios";

export default async function SSRPage() {

  let data: any[] = [];

  try {

    const token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluQGdtYWlsLmNvbSIsImlhdCI6MTc3OTE3MjExNCwiZXhwIjoxNzc5MTc1NzE0fQ.G1a0LEuks7PcrBILRXKBMrPZWwwqJ90f-kHVmmxS2EQ";

    const res = await axios.get(
      "http://127.0.0.1:3001/deliveryman/listall",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    data = res.data;

  } catch (error: any) {
    console.log("SSR ERROR:", error.message);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10 text-black">

      <h1 className="text-3xl font-bold mb-6">
        Deliveryman List 
      </h1>

      {data.length === 0 ? (
        <p>No Data Found</p>
      ) : (
        <div className="grid gap-4">

          {data.map((d: any) => (
            <div
              key={d.id}
              className="bg-white p-5 rounded shadow"
            >

              <p className="font-bold text-lg">
                {d.fullName}
              </p>

              <p>{d.email}</p>

              <p>{d.phone}</p>

              <p className="text-gray-600">
                {d.area} | {d.status}
              </p>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}
