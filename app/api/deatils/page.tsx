import Link from "next/link";

export default function DetailsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-cyan-500 to-blue-700 flex justify-center items-center p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-lg">

        <h1 className="text-4xl font-bold text-center mb-8">
          Weather Details
        </h1>

        <div className="grid grid-cols-2 gap-4">

          <div className="bg-blue-100 p-4 rounded-xl">
            <h3 className="font-bold">Temperature</h3>
            <p>32°C</p>
          </div>

          <div className="bg-blue-100 p-4 rounded-xl">
            <h3 className="font-bold">Condition</h3>
            <p>Sunny</p>
          </div>

          <div className="bg-blue-100 p-4 rounded-xl">
            <h3 className="font-bold">Humidity</h3>
            <p>65%</p>
          </div>

          <div className="bg-blue-100 p-4 rounded-xl">
            <h3 className="font-bold">Wind Speed</h3>
            <p>12 km/h</p>
          </div>

          <div className="bg-blue-100 p-4 rounded-xl">
            <h3 className="font-bold">Visibility</h3>
            <p>10 km</p>
          </div>

          <div className="bg-blue-100 p-4 rounded-xl">
            <h3 className="font-bold">Pressure</h3>
            <p>1013 hPa</p>
          </div>

        </div>

        <Link
          href="/"
          className="block text-center mt-8 bg-blue-600 text-white py-3 rounded-xl"
        >
          Back To Dashboard
        </Link>
      </div>
    </div>
  );
}