const Navbar = () => {
  return (
    <div className="container max-w-5xl mx-auto mb-5">
      <div className="bg-[url(https://images.unsplash.com/photo-1497250681960-ef046c08a56e)] bg-cover bg-center h-40 rounded-xl relative mb-5">
        <div className="absolute inset-0 bg-black/40 rounded-xl"></div>
        <h1 className="relative text-white text-5xl font-bold text-center pt-10">
          Todo App
        </h1>
      </div>
      {/* <ul className="buttons flex gap-1 justify-center">
        <li className="flex1"><button className="Today bg-green-100 hover:bg-green-600 px-6 py-3 rounded-2xl cursor-pointer font-bold">Today</button></li>
        <li className="flex1"><button className="Pending bg-green-100 hover:bg-green-600 px-6 py-3 rounded-2xl cursor-pointer font-bold">Pending</button></li>
        <li className="flex1"><button className="Overdue bg-green-100 hover:bg-green-600 px-6 py-3 rounded-2xl cursor-pointer font-bold">Overdue</button></li>
      </ul> */}
    </div>
  );
};

export default Navbar;
