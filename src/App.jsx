import "./App.css";
import { useGetProductsQuery } from "./features/product/productSlice2";
import CardProduct from "./components/card/card-product";
import SkeletonCardProduct from "./components/card/skeleton-card-product";
import { NavLink } from "react-router";

function App() {
  const { data, isLoading } = useGetProductsQuery();
  const array = [1, 2, 3, 4, 5, 6, 7, 8];

  console.log("data from RTK Query", data);

  return (
    <>
      <div class="w-screen h-screen overflow-hidden relative before:block before:absolute before:bg-black before:h-full before:w-full before:top-0 before:left-0 before:z-10 before:opacity-30">
        <img         
          src="https://t4.ftcdn.net/jpg/02/41/73/29/360_F_241732988_focpM4WbTGh0YISbtVLVq109p2KyOFIt.jpg"
          class="absolute top-0 left-0 min-h-full object-cover"
          alt=""
        />
        <div class="relative z-20 max-w-screen-lg mx-auto grid grid-cols-12 h-full items-center">
          <div class="col-span-6">
            <span class="uppercase text-white hover:text-gray-300 text-xs font-bold mb-2 block">
              WE ARE MODEL
            </span>
            <h1 class="text-white  hover:text-gray-300 font-extrabold text-5xl mb-8">
             In Fashion Modeling & Styling
            </h1>
            <p class="text-stone-100 text-base  hover:text-gray-300">
              Elevate Your Brand with Our Top Models
            </p>
            <button class="mt-8  text-white uppercase py-4 text-base font-bold px-10 border border-white hover:bg-white hover:text-black hover:bg-opacity-10">
              Beautiful Fashion Begins with the Right Model
            </button>
          </div>
        </div>
      </div>




<section className="relative py-24 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 text-center overflow-hidden">
  {/* Decorative Background Circle */}
  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#f2f2ff] dark:bg-[#a4a4eb] opacity-20 blur-3xl pointer-events-none z-0" />

  <div className="relative z-10 max-w-3xl mx-auto px-4">
    <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
      Discover Our
      <br />
      <span className="text-[#4f46e5] dark:text-[#818cf8]">New Collections</span>
    </h2>

    <p className="mt-6 text-lg sm:text-xl text-gray-600 dark:text-gray-300">
      Explore the newest arrivals in phones, electronics, fashion, and accessories — carefully curated for modern lifestyles.
    </p>

    <p className="mt-4 text-lg sm:text-xl text-gray-600 dark:text-gray-300">
      Enjoy fresh trends, exclusive deals, and seamless shopping — all in one place.
    </p>

    <div className="mt-10">
      <button className="px-8 py-4 bg-[#4f46e5] hover:bg-[#4338ca] text-white text-base sm:text-lg font-semibold rounded-full shadow-lg transition duration-300">
        Explore Collections
      </button>
    </div>
  </div>
</section>











   

      <section className="bg-white dark:bg-gray-900">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-4 px-4">
          <div className="relative rounded-lg overflow-hidden group">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwF4i45_kkGexMF6vfZPQnoX5hw1idsnVokBXXg__lvu9YAUmTCfRWXNy9MgtugIyU4Rg&usqp=CAU"
              alt="HeadPhone"
              className="w-full h-[270px] object-cover object-top rounded-lg transform group-hover:scale-105 transition duration-300 ease-in-out"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white p-4 rounded-lg text-center shadow-md z-10 md:inset-0 md:flex md:flex-col md:justify-end md:p-6 md:text-black md:bg-transparent md:text-left">
              <p className="text-2xl font-bold mb-1">
                <span className="text-blue-600">Phone</span>
              </p>
              <p className="text-sm font-semibold text-gray-800">NEW ARRIVALS</p>
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden group">
            <img
              src="https://m.media-amazon.com/images/I/51PhU7P41XL.jpg"
              alt="Tables"
              className="w-full h-[270px] object-cover rounded-lg transform group-hover:scale-105 transition duration-300 ease-in-out"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white p-4 rounded-lg text-center shadow-md z-10 md:inset-0 md:flex md:flex-col md:justify-end md:p-6 md:text-black md:bg-transparent md:text-left">
              <p className="text-2xl font-bold mb-1">
                <span className="text-blue-600">Table</span>
              </p>
              <p className="text-sm font-semibold text-gray-800">NEW ARRIVALS</p>
            </div>
          </div>

          {/* Discount Banner */}
          <div className="sm:h-[200px] md:h-[260px] col-span-full bg-[#e7e7e7] rounded-lg p-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-center text-[#eeeeee] text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-extrabold">
              DISCOUNT
            </div>
            <div className="relative z-10 mt-3">
              <p className="text-[20px] sm:text-[30px] md:text-[44px] font-bold text-red-600 mb-1">
                🔥 40% OFF EVERYTHING 🔥{" "}
                <i className="text-purple-600 font-extralight">
                  ALL PRODUCTS
                </i>
              </p>
              <p className="text-yellow-600 text-sm sm:text-lg">
              Our Products Are So Amazing — 
              <span className="text-black">  You Have to See It to Believe It!  </span>
                Shop Now and Save Big!
              </p>
            </div>
          </div>
        </div>
      </section>
      

     
    </>
  );
}

export default App;
