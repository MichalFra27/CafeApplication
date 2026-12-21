import { Outlet, Link } from "react-router-dom";

function BaseLayout() {
  return (
    <div className="min-h-screen bg-[#FBF3E4] text-[#3B2A1E]">
      <header className="border-b-2 border-[#e9d5B0] px-6 py-7 text-center">
        <Link to="/" className="font-serif text-5xl font-bold tracking-tight sm:text-7xl">
        Toasted <span className="text-[#B45F1E]">Cafe</span>
        </Link>
      </header>
      <main className="mx-auto max-w-5x1 px-6 pb-12">
        <Outlet />
      </main>
    </div> 
  );
}

export default BaseLayout;