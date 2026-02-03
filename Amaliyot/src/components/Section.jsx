import React from 'react'
import Coffe from '../assets/Coffe.png'
import Group24 from '../assets/Group 24.png'
import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import coffe1 from '../assets/coffe1.png'
import coffe2 from '../assets/coffe2.png'
import coffe3 from '../assets/coffe3.png'
import section1 from '../assets/section1.png'
import section2 from '../assets/section2.png'
import section3 from '../assets/section3.png'
import section4 from '../assets/section4.png'
import section5 from '../assets/section5.png'

const Section = () => {

  const products = [
    { id: 1, title: "Fast Coffee", price: "7,45$", ml: "330 ml", img: coffe1 },
    { id: 2, title: "Fast Coffee", price: "7,45$", ml: "330 ml", img: coffe2 },
    { id: 3, title: "Cappuccino", price: "7,45$", ml: "330 ml", img: coffe3 },
  ];

  return (
    <section className="px-10 mt-24">

      <div className="flex flex-col md:flex-row items-center justify-between gap-16">
        <div className="flex flex-col gap-16 max-w-xl">
          <div className="flex flex-col gap-6">
            <h1 className="text-6xl font-bold leading-tight">
              New Cafe <br/>
              by <span className="text-[#35C66B]">StarBucks</span>
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Have time to buy the most harmonious drinks in the <br/>
              new Starbucks coffee and don't forget about the discount!
            </p>
            <div className="flex gap-6 mt-4">
              <button className="bg-[#35C66B] text-black px-8 py-3 rounded-full font-medium hover:opacity-90 transition">
                Select a coffee
              </button>
              <button className="bg-gray-900 text-gray-300 px-8 py-3 rounded-full font-medium border border-gray-700 hover:bg-gray-800 transition">
                More
              </button>
            </div>
          </div>

          <div className="flex gap-24">
            <div>
              <h1 className="text-6xl font-bold">
                9k<span className="text-[#35C66B]">+</span>
              </h1>
              <p className="text-gray-400">Premium <br/> Users</p>
            </div>
            <div>
              <h1 className="text-6xl font-bold">
                2k<span className="text-[#35C66B]">+</span>
              </h1>
              <p className="text-gray-400">Happy <br/> Customer</p>
            </div>
            <div>
              <h1 className="text-6xl font-bold">
                28<span className="text-[#35C66B]">+</span>
              </h1>
              <p className="text-gray-400">Awards <br/> Winning</p>
            </div>
          </div>
        </div>

        <img className="w-[384px]" src={Coffe} alt="Coffee"/>
      </div>

      <div className="bg-white border border-gray-300 flex items-center justify-center gap-16 py-6 rounded-3xl mt-16 max-w-3xl mx-auto">
        <img className="w-180" src={Group24} alt="Group24"/>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-12 mt-16 max-w-6xl mx-auto">
        <img className="w-72 md:w-145" src={img1} alt="Delicious"/>
        <div className="flex flex-col gap-6 justify-center">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            We make <br/>
            <span className="text-[#35C66B]">delicious</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            Only in 2021 we have made more than 100,000 <br/>
            orders for you, your loved ones, all of you, and in <br/>
            2022 we are ready to dominate the market
          </p>

          <div className="relative w-full max-w-md mt-6">
            <img className="w-full rounded-xl" src={img2} alt="Cooking Process"/>
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="bg-[#35C66B] text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition">
                Cooking Process
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-start gap-12 mt-16 max-w-6xl mx-auto">
        <div className="flex-1">
          <h1 className="text-6xl font-bold leading-tight">
            New Our <br/>
            <span className="text-[#35C66B]">Products</span>
          </h1>
        </div>
        <div className="flex-1">
          <p className="text-gray-400 text-lg leading-relaxed">
            Have time to buy the most harmonious drinks <br/>
            in the new Starbucks coffee and don't forget <br/>
            about the discount! Starbucks coffee and <br/>
            don't forget about the discount!
          </p>
        </div>
      </div>

      <div className="min-h-screen flex items-center justify-center mt-16">
        <div className="flex gap-8 flex-wrap justify-center">
          {products.map((item, index) => (
            <div
              key={item.id}
              className={`w-260px rounded-2xl p-6 text-center bg-[#121917] shadow-md
                ${index === 0 ? "border-2 border-purple-500" : ""}
                ${index === 2 ? "border-2 border-green-500" : ""}`}>
              <img src={item.img} alt={item.title} className="w-140px mx-auto mb-5"/>
              <h3 className="text-xl font-semibold mb-1 text-white">{item.title}</h3>
              <p className="text-sm text-gray-400 mb-4">Our cafe will serve <br/> you quickly</p>
              <div className="flex justify-center gap-4 mb-5">
                <span className="text-xl font-bold text-white">{item.price}</span>
                <span className="text-sm text-gray-400 self-end">{item.ml}</span>
              </div>
              <button className="w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-3 rounded-full transition">
                Buy Product
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-end gap-12 mt-16 max-w-6xl mx-auto">
        <div className='flex-1'>
          <p className="text-gray-400 text-lg leading-relaxed">
            Only in 2021 we have made more than 100,000 <br/>
            orders for you, your loved ones, all of you, and in <br/>
            2022 we are ready to destroy the market
          </p>
        </div>
        <div className='flex-1'>
          <h1 className="text-6xl font-bold leading-tight text-right">
            Our New <br/>
            <span className="text-[#35C66B]">Events</span>
          </h1>
        </div>
      </div>

      <div className="flex gap-6 justify-center mt-24 flex-wrap">
        <div className="relative w-120">
          <img className="w-full rounded-xl" src={section1} alt="Special Offer"/>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <p className="text-white text-2xl font-bold text-center">
              TWO COFFEE <br/> FOR 1 PRICE
            </p>
            <button className="bg-[#35C66B] cursor-pointer text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition">
              More
            </button>
          </div>
        </div>

        <div className="relative w-120">
          <img className="w-full rounded-xl" src={section2} alt="Special Offer"/>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <p className="text-white text-2xl font-bold text-center">
              KITCHEN <br/> TOUR
            </p>
            <button className="bg-[#35C66B] cursor-pointer text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition">
              More
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-6 justify-center mt-8 flex-wrap">
        <div className="relative w-80">
          <img className="w-full rounded-xl" src={section3} alt="Special Offer"/>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <p className="text-white text-2xl font-bold text-center">
              FREE COFFEE <br/> FOR 3 COFFEE
            </p>
            <button className="bg-[#35C66B] cursor-pointer text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition">
              More
            </button>
          </div>
        </div>

        <div className="relative w-80">
          <img className="w-full rounded-xl" src={section4} alt="Special Offer"/>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <p className="text-white text-2xl font-bold text-center">
              OUR <br/> INSTAGRAM
            </p>
            <button className="bg-[#35C66B] cursor-pointer text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition">
              More
            </button>
          </div>
        </div>

        <div className="relative w-80">
          <img className="w-full rounded-xl" src={section5} alt="Special Offer"/>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <p className="text-white text-2xl font-bold text-center">
              WHERE ARE YOU <br/> CHOOSE US?
            </p>
            <button className="bg-[#35C66B] cursor-pointer text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition">
              More
            </button>
          </div>
        </div>
      </div>

    </section>
  )
}

export default Section