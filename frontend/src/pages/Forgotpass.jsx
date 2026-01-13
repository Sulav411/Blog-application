import React from 'react'

const Forgotpass = () => {
  return (
    <div className='flex items-center justify-center h-screen'>
        <div className=' w-96 px-5 flex flex-col justify-center  rounded-lg py-8 shadow-[8px_8px_40px_rgba(0,0,0,0.1)]'>
            <div className='font-bold text-2xl text-[#7f56d9]'>Forgot your password</div>
            <span className='mt-6'>Please enter your email address to reset your password</span>
            <div className='mt-4 font-semibold'>Email Address</div>
                <label className='mt-1'>
                    <input type="email" placeholder='example@gmail.com' className='border  px-3 py-2 rounded-lg w-full outline-none' />
                </label>
                <a href="/otp" className='mt-6 border px-2 py-3 rounded-lg bg-[#7F56D9] text-white hover:bg-[#463272] text-center'>Send request reset link</a>
                <a href="/login" className='mt-4 text-[#7F56D9] text-center'>Back to Login</a>
            </div>
        </div>
  )
}

export default Forgotpass