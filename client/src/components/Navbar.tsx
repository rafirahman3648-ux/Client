import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets';
import { Link, useNavigate } from 'react-router-dom';
import { authClient } from '@/lib/auth-client';
import { UserButton } from '@daveyplate/better-auth-ui';
import api from '@/configs/axios';
import { toast } from 'sonner';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const navigate = useNavigate()
  const [credits, setCredits] = useState(0)

  const {data: session} = authClient.useSession()

  const getCredits = async () => {
      try{
        const {data} = await api.get('/api/user/credits');
        setCredits(data.credits)
      } catch (error: any) {
          toast.error(error?.response?.data?.message || error.message)
          console.log(error)
      }
  }

  useEffect(() => {
  if (session?.user) {
    const fetchCredits = async () => {
      await getCredits();
    };
    fetchCredits();
  }
}, [session?.user]);


  return (
    <>
      {/* Star Animation Background */}
      <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-black" />
        <div className="stars" />
        <div className="stars2" />
        <div className="stars3" />
      </div>

      <nav className="relative z-50 flex items-center justify-between w-full py-4 px-4 md:px-16 lg:px-24 xl:px-32 backdrop-blur border-b text-white border-slate-800">
        <Link to="/">
          <img src={assets.logo} alt="logo" className='h-5 sm:h-7' />
        </Link>

        <div className="hidden md:flex items-center gap-8 transition duration-500">
          <Link to='/' >Products</Link>
          <Link to='/projects' >My Projects</Link>
          <Link to='/community' >Community</Link>
          <Link to='/pricing' >Pricing</Link>
        </div>

        <div className="flex items-center gap-3">
          {!session?.user?(
            <button onClick={()=> navigate("/auth/signin")} className="px-6 py-1.5 max-sm:text-sm bg-indigo-600 active:scale-95 hover:bg-indigo-700 transition rounded">
            Get started
          </button>
          ):(
             <>
             <button className='bg-white/10 px-5 py-1.5 text-xs sm:text-sm border text-gray-200'>Credits: <span className='text-indigo-300'>{credits}</span></button>
             <UserButton size="icon"/>
             </>
          )
   
          }
          <button id="open-menu" className="md:hidden active:scale-90 transition" onClick={() => setMenuOpen(true)} >
            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu with slide-in/out */}
      <div
        className={`fixed inset-0 z-[100] bg-black/60 text-white backdrop-blur flex flex-col items-center justify-center text-lg gap-8 md:hidden transform transition-transform duration-300
          ${menuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0 pointer-events-none"}
        `}
      >
        <Link to='/' onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to='/projects' onClick={() => setMenuOpen(false)}>My Projects</Link>
        <Link to='/community' onClick={() => setMenuOpen(false)}>Community</Link>
        <Link to='/pricing' onClick={() => setMenuOpen(false)}>Pricing</Link>

        <button className="active:ring-3 active:ring-white aspect-square w-10 h-10 p-1 items-center justify-center bg-slate-100 hover:bg-slate-200 transition text-black rounded-md flex" onClick={() => setMenuOpen(false)} >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18"/>
            <path d="m6 6 12 12"/>
          </svg>
        </button>
      </div>

      {/* MODIFIED BACKGROUND: Reduced opacity SVG + integrated blur gradients */}
      <svg className="absolute inset-0 -z-10 w-full h-full blur-[300px] opacity-70 pointer-events-none" width="1440" height="900" viewBox="0 0 1440 900" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="a"><feGaussianBlur stdDeviation="50"/></filter>
          <filter id="b"><feGaussianBlur stdDeviation="50"/></filter>
        </defs>
        <g filter="url(#a)"> 
          <path d="M1279.12 651.482c-22 6.106-44 12.212-135.83 19.142-91.82 6.929-252.813 14.497-345.534 14.119s-112.296-8.932-132.029-20.074c-40.902-23.095-67.695-48.431-92.222-82.426-43.46-60.236-63.449-115.445-66.098-143.181-2.37-24.804 6.608-45.711 18.307-63.328 12.043-18.137 33.695-29.82 71.913-43.681 73.132-26.523 132.819-39.093 158.087-37.728 35.983 1.944 85.151 19.972 133.921 42.519 54.55 25.219 85.81 54.21 147.755 103.202 40.89 42.153 74.78 87.455 96.15 121.421 9.68 13.541 17 19.579 26.15 28.613" stroke="#8C00FF" strokeWidth="130" strokeLinecap="round"/> 
        </g>
        <g filter="url(#b)"> 
          <path d="M984.952 466.869c-15.802 15.902-31.604 31.803-106.587 82.344-74.982 50.541-208.666 135.24-287.962 179.98-79.297 44.74-100.155 46.955-122.408 47.039-46.123.173-81.297-8.423-118.747-25.508-66.356-30.274-110.243-67.666-125.983-90.043-14.077-20.012-16.578-42.214-15.158-62.931 1.461-21.329 14.257-41.82 40.13-72.221 49.508-58.173 94.326-97.906 116.549-109.022 31.647-15.829 82.36-24.343 134.93-28.808 58.801-4.994 99.563 4.55 176.224 16.248 55.375 16.094 106.309 38.276 141.054 56.869 14.842 6.848 24.021 8.443 36.22 11.703" stroke="#3E0090" strokeWidth="130" strokeLinecap="round"/> 
        </g>
      </svg>

 <style>
  {`
    @keyframes animStar {
      from { transform: translateY(0px); }
      to { transform: translateY(-2000px); }
    }

    .stars {
      width: 1px;
      height: 1px;
      background: transparent;
      box-shadow:
        100px 200px #fff, 300px 400px #fff, 500px 100px #fff, 700px 600px #fff,
        900px 300px #fff, 1100px 800px #fff, 1300px 500px #fff, 200px 700px #fff,
        400px 900px #fff, 600px 200px #fff, 800px 1000px #fff, 1000px 400px #fff,
        1200px 600px #fff, 1400px 800px #fff, 150px 150px #fff, 350px 550px #fff,
        550px 750px #fff, 750px 950px #fff, 950px 150px #fff, 1150px 350px #fff;
      animation: animStar 50s linear infinite;
    }

    .stars2 {
      width: 2px;
      height: 2px;
      background: transparent;
      box-shadow:
        200px 100px #fff, 400px 500px #fff, 600px 800px #fff, 800px 300px #fff,
        1000px 700px #fff, 1200px 900px #fff, 1400px 200px #fff, 150px 400px #fff,
        350px 600px #fff, 550px 100px #fff, 750px 500px #fff, 950px 700px #fff;
      animation: animStar 100s linear infinite;
    }

    .stars3 {
      width: 3px;
      height: 3px;
      background: transparent;
      box-shadow:
        300px 300px #fff, 700px 700px #fff, 1100px 500px #fff, 500px 900px #fff,
        900px 100px #fff, 1300px 400px #fff;
      animation: animStar 150s linear infinite;
    }
  `}
</style>

    </>
  )
}

export default Navbar

