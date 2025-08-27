import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React, { useRef, useState } from 'react'
import { BiHomeAlt } from 'react-icons/bi'
import { IoIosArrowUp } from 'react-icons/io'
import { Link } from 'react-router-dom'
import FinishRidepopup from '../components/FinishRidepopup'

const CaptionRiding = () => {
    const [Finishridepopup, setFinishRidepopup] = useState(false)
    const finishRidepopupRef = useRef(null)

    const [captionRiding, setcaptionRiding] = useState(true)
    const captionRidingRef = useRef(null)

    // CationRiding
    useGSAP(() => {
        if (captionRiding) {
          gsap.to(captionRidingRef.current, {
            transform: "translateY(0)",
            
          });
        } else {
          gsap.to(captionRidingRef.current, {
            transform: "translateY(100%)",
           
          });
        }
    })
    useGSAP(() => {
        if (Finishridepopup) {
          gsap.to(finishRidepopupRef.current, {
            transform: "translateY(0)",
            
          });
        } else {
          gsap.to(finishRidepopupRef.current, {
            transform: "translateY(100%)",
           
          });
        }
      }, [Finishridepopup]);
  return (
    <div className="h-screen">
    <div>
     {" "}
     <img
       src="../../public/Picsart_24-12-11_22-12-07-121.png"
       className="absolute w-1/4 py-7 ml-5"
       alt=""
     />
     <Link className="fixed bg-white rounded-full" to="/caption-home">
       <BiHomeAlt className="fixed top-7 bg-white rounded-full p-1 right-4 text-4xl " />
     </Link>
   </div>
     <div className="h-4/5">
       <img
         src="../../public/Map.jpg"
         className="h-full w-full object-cover"
         alt=""
         srcset=""
       />
     </div>
     <div ref={captionRidingRef} onClick={() => 
        {
            setFinishRidepopup(true)
        }
      } className="h-1/5 p-4 translate-y-full rounded-t-xl bg-amber-400 relative flex justify-between items-center">
     <h5 className=''>
        <IoIosArrowUp className='top-4 absolute left-[50%]  text-3xl' />
      </h5>
        <h4 className='text-2xl font-bold'>4 KM away</h4>
        <button className='bg-green-500 text-white font-bold text-lg rounded-lg p-2 hover:bg-green-600'>Complete Ride</button>
     </div>
     <div ref={finishRidepopupRef} className="fixed w-full translate-y-full z-10 bottom-0 bg-white rounded-t-2xl flex justify-between">
        <FinishRidepopup setFinishRidepopup={setFinishRidepopup} />
      </div>
   </div>
  )
}

export default CaptionRiding