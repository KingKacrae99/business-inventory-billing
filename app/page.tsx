export default function Home() {
  return (
    <main className="w-full min-h-screen rounded-md flex flex-col justify-center items-center ">
      <form
        className="w-lg m-auto inset-shadow-2xs shadow-md rounded-lg p-10 flex flex-col justify-center items-center ">
        <h1 className="text-2xl mb-5 text-indigo-900 font-merriweather font-semibold ">Login</h1>
        <div className="w-full mt-10 mb-5">
          <label className="text-lg text-indigo-900">Username</label><br></br>
          <input type="text" className="w-full p-2 rounded-md border border-gray-300 "/>
        </div>
        <div className="w-full mb-5">
          <label className="text-lg text-indigo-900">Password</label><br></br>
          <input type="text" className="w-full p-2 rounded-md border border-gray-300 "/>
        </div>
        <div className="w-full p-4 text-center">
          <button className="w-[60%] border-1 rounded-lg bg-indigo-900 shadow p-3 text-white hover:bg-indigo-700">
            Login
          </button>
        </div>
      </form>
    </main>
  );
}
