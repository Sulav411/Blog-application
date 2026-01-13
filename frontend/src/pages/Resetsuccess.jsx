import React from 'react'

const Resetsuccess = () => {
  return (
    <div className='flex items-center justify-center h-screen'>
        <div className='w-96 px-5 flex flex-col justify-center  rounded-lg py-8 shadow-[8px_8px_40px_rgba(0,0,0,0.1)]'>
            <span className='font-bold text-2xl text-[#7f56d9]'>Password reset</span>
        <p className='text-gray-500'>Your password has been successfully reset. Click confirm to set a new password.</p>
        <a href="/newpassword" className='mt-6 border px-2 py-3 rounded-lg bg-[#7F56D9] text-white hover:bg-[#463272] text-center'>Conifrm</a>
        </div>
    </div>
  )
}

export default Resetsuccess