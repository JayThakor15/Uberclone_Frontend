import React from 'react'
import { Link } from 'react-router-dom'

const Start = () => {
  return (
    <div>
        <div className=' bg-cover bg-bottom bg-[url("../../public/Home_Background.png")] h-[780px] w-full flex justify-between flex-col bg-red-500'>
           <img className=' w-1/5 h-1/9 mt-4 ml-5' src="../../public/Picsart_24-12-11_22-12-07-121.png" alt="Logo" />
            <div className='bg-white pb-10 py-4 px-4 rounded-md'>
                {/* Flex container for text and logo */}
                <h2 className='text-2xl font-extrabold flex items-center'>
                  Get Started with
                  <img 
                    className='w-15 h-10 ml-2' 
                    src="../../public/Picsart_24-12-11_22-12-07-121.png" 
                    alt="Logo" 
                  />
                </h2>
                <Link to="/login" className='flex justify-center items-center w-full bg-black text-white py-3 rounded-xl mt-4'>Continue</Link>
            </div>
        </div>
    </div>
  )
}

export default Start
