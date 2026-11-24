
export default function Home() {
  return (
    <main className="min-h-screen">

  
      <header className="bg-white w-full">
        <div className="flex items-center justify-between px-8 py-5">

          <div className="flex items-center gap-10">

            <div className="w-12 h-12 rounded-full bg-[#00754A] flex items-center justify-center text-white text-3xl">
              ★
            </div>

            <nav className="hidden md:flex gap-8 font-bold text-sm tracking-widest">
              <a href="#">MENU</a>
              <a href="#">REWARDS</a>
              <a href="#">GIFT CARDS</a>
            </nav>

          </div>

          <div className="flex items-center gap-4">

            <a href="#" className="hidden md:block text-sm">
              Find a store
            </a>

            <button className="border border-black rounded-full px-5 py-2">
              Sign in
            </button>

            <button className="bg-black text-white rounded-full px-5 py-2">
              Join now
            </button>

          </div>
        </div>


        <div className="bg-[#173F35] text-white px-10 py-4 font-bold tracking-widest text-sm">
          STARBUCKS® REWARDS
        </div>
      </header>

    
      <section className="bg-[#D4E9E3] min-h-[750px] flex items-center px-8 md:px-12">

        <div className="max-w-xl">

          <h1 className="text-4xl font-bold text-[#172D29] leading-tight">
            FREE COFFEE
            <br />
            IS A TAP AWAY
          </h1>

          <p className="text-lg text-gray-700 mt-6">
            Join now to start earning Rewards.
          </p>

          <button className="bg-[#00845A] text-white rounded-full px-6 py-2 mt-8 font-bold hover:bg-green-900 transition">
            Join now
          </button>

          <p className="mt-5 text-gray-700">
            Or <a href="#" className="underline">join in the app</a> for the best experience
          </p>

        </div>

      </section>
      <br />
      <br />
      <div className="text-center">
        <h1 className="text-2xl">Getting Started is easy</h1>
        <br />
        <p>Earn Stars and get reward in few easy steps</p>
      </div>
      <br />



      <div className="flex gap-20 p-7">
        <div className="text-center">
          <div className="h-10 w-10 rounded-full border-2 border-green-700  flex-col ml-30 text-2xl p-1 text-center">1</div>
          <br />
          <h1 className="text-2">Create an Account </h1>
          <p className="text-sm">To get started,jion now .You can also join in the</p>
          <p>app to get access to the full range of Sturbks</p>
          <p>Reward benefit.</p>
        </div>


        <div className="">
          <div className="h-10 w-10 rounded-full border-2 border-green-700  flex-col ml-30 text-2xl p-1 text-center">2</div>
          <br />
          <h1 className="text-center">Create an Account </h1>
          <p>To get started,jion now .You can also join in the</p>
          <p>app to get access to the full range of Sturbks</p>
          <p>Reward benefit.</p>
        </div>


        <div className="text-c items-center">
          <div className="h-10 w-10 rounded-full border-2 border-green-700  flex-col ml-30 text-2xl p-1 text-center">3</div>
          <br />
          <h1 className="text-center">Create an Account </h1>
          <p>To get started,jion now .You can also join in the</p>
          <p>app to get access to the full range of Sturbks</p>
          <p>Reward benefit.</p>
        </div>
      </div>



      <div>
        <div className="bg-[#D4E9E3] text-center p-20">
          <h1 className="text-2xl">Get your Favorits for free</h1>
          <div className="flex justify-center h-20 p-10 gap-8">
            <h1>25💎</h1>
            <h1>50💎</h1>
            <h1>150💎</h1>
            <h1>200💎</h1>
            <h1>400💎</h1>
          </div>
        </div>
        <div className="bg-[#63a391] text-center h-60 p-10">
          <h1 className="text-2xl">Customize your drink</h1>
          <br />
          <p>Make your drink just with an extra </p>
          <p>espresso shot, dairy or dash of </p>
          <p>your favorite syrips</p>
        </div>
      </div>

      <div className="text-center p-15">
        <h1 className="text-2xl">Endles Extras</h1>
        <h6>Earn Stars and get rewarded in a few easy </h6>
      </div>



      <div className="flex justify-center p-20 gap-10">
        <div>
          <div className="h-13 w-13  border-2 border-green-900 rounded-full ml-30"></div>
          <br />
          <h1 className="text-2xl text-center">Fun freebies</h1>
          <p>Not only can you earn free coffe,look foward</p>
          <p>to a birthday treat coffee and tea refills</p>
        </div>


        <div>
          <div className="h-13 w-13  border-2 border-green-900 rounded-full ml-30"></div>
          <br />
          <h1 className="text-2xl text-center">Fun freebies</h1>
          <p>Not only can you earn free coffe,look foward</p>
          <p>to a birthday treat coffee and tea refills</p>
        </div>



        <div>
          <div className="h-13 w-13  border-2 border-green-900 rounded-full ml-30"></div>
          <br />
          <h1 className="text-2xl text-center">Fun freebies</h1>
          <p>Not only can you earn free coffe,look foward</p>
          <p>to a birthday treat coffee and tea refills</p>
        </div>
      </div>


        </main>
  );
}
