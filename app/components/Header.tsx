export default function Header() {
  return (
    <>
      {/* Header */}
      <header className="bg-white w-full">

        <div className="flex items-center justify-between px-6 md:px-12 py-5">

          {/* Logo */}
          <div className="flex items-center gap-10">

            <div className="w-12 h-12 rounded-full bg-green-800 text-white flex items-center justify-center text-3xl">
              ★
            </div>

            {/* Menu */}
            <nav className="hidden md:flex gap-8 font-bold text-sm tracking-widest">
              <a href="#">MENU</a>
              <a href="#">REWARDS</a>
              <a href="#">GIFT CARDS</a>
            </nav>

          </div>

          {/* Right Buttons */}
          <div className="flex items-center gap-4">

            <a href="#" className="hidden md:block text-sm font-semibold">
              📍 Find a store
            </a>

            <button className="border border-black rounded-full px-5 py-2 text-sm">
              Sign in
            </button>

            <button className="bg-black text-white rounded-full px-5 py-2 text-sm font-bold">
              Join now
            </button>

          </div>

        </div>

        {/* Green Navbar */}
        <div className="bg-[#173F35] text-white px-8 md:px-16 py-4 font-bold tracking-widest text-sm">
          STARBUCKS® REWARDS
        </div>

      </header>


      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#D4E9E3] min-h-[650px] flex items-center">

        {/* Text */}
        <div className="relative z-10 px-8 md:px-16 py-20">

          <h1 className="text-3xl md:text-4xl font-bold text-[#172D29] leading-tight">
            FREE COFFEE
            <br />
            IS A TAP AWAY
          </h1>

          <p className="mt-6 text-lg text-gray-700">
            Join now to start earning Rewards.
          </p>

          <button className="mt-8 bg-[#00845A] text-white rounded-full px-6 py-2 font-bold hover:bg-green-900 transition">
            Join now
          </button>

          <p className="mt-5 text-gray-700">
            Or <a href="#" className="underline font-semibold">join in the app</a> for the best experience
          </p>

        </div>


        {/* Star Design - No Image */}

        <div className="absolute top-1/2 -right-40 md:-right-32 -translate-y-1/2 w-[550px] h-[550px] md:w-[800px] md:h-[800px]">

          <div
            className="absolute inset-0 bg-[#D6A447]"
            style={{
              clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 94%, 50% 72%, 21% 94%, 32% 57%, 2% 35%, 39% 35%)"
            }}
          />

          <div
            className="absolute inset-[25px] bg-[#173F35]"
            style={{
              clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 94%, 50% 72%, 21% 94%, 32% 57%, 2% 35%, 39% 35%)"
            }}
          />

          <div
            className="absolute inset-[50px] bg-[#D4E9E3]"
            style={{
              clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 94%, 50% 72%, 21% 94%, 32% 57%, 2% 35%, 39% 35%)"
            }}
          />

          <div
            className="absolute inset-[75px] bg-[#00845A]"
            style={{
              clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 94%, 50% 72%, 21% 94%, 32% 57%, 2% 35%, 39% 35%)"
            }}
          />

          <div
            className="absolute inset-[100px] bg-[#D6A447]"
            style={{
              clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 94%, 50% 72%, 21% 94%, 32% 57%, 2% 35%, 39% 35%)"
            }}
          />

          <div
            className="absolute inset-[125px] bg-[#173F35]"
            style={{
              clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 94%, 50% 72%, 21% 94%, 32% 57%, 2% 35%, 39% 35%)"
            }}
          />

          <div
            className="absolute inset-[150px] bg-[#D4E9E3]"
            style={{
              clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 94%, 50% 72%, 21% 94%, 32% 57%, 2% 35%, 39% 35%)"
            }}
          />

          <div
            className="absolute inset-[175px] bg-[#D6A447]"
            style={{
              clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 94%, 50% 72%, 21% 94%, 32% 57%, 2% 35%, 39% 35%)"
            }}
          />

        </div>

      </section>
    </>
  );
}