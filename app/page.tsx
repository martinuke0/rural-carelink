export default function Home() {
  return (
    <main className="min-h-screen bg-emerald-50 flex items-center justify-center p-8">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold text-emerald-900 mb-4">CareLink Rural</h1>
        <p className="text-xl text-emerald-800 mb-6">
          Reliable home care matching for rural families and seniors.
        </p>
        <p className="text-emerald-700">
          Addressing the critical shortage of caregivers where supply is falling and demand is rising.
        </p>
        <div className="mt-8 space-x-4">
          <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium">Find Care</button>
          <button className="border border-emerald-300 text-emerald-800 px-6 py-3 rounded-lg font-medium">Become a Caregiver</button>
        </div>
      </div>
    </main>
  );
}
