import React, {useState} from 'react'

const otp = () => {
   const [code, setCode] = useState(["", "", "", "", ""]);  
   const [isDisabled, setIsDisabled] = useState(true);  
   function disableButton(){
        if (code.trim().length === 5){
            setIsDisabled(false);
            return
        }
        console.log(code);
        setCode(["", "", "", "", ""]);
}

  return (
    <div className='flex items-center justify-center h-screen'>
        <div className=' w-96 px-5 flex flex-col justify-center  rounded-lg py-8 shadow-[8px_8px_40px_rgba(0,0,0,0.1)]'>
            <span className='font-bold text-2xl text-[#7f56d9]'>Check your email</span>
            <p className='text-gray-500'>We sent a reset link to your email address.</p>
            <p className='text-gray-500'>Enter 5 digit code that mentioned in the email</p>
            <div className='flex justify-between mt-9.5   '> 
                <input type="number" className='h-14 w-14 border rounded-xl no-spinner text-center text-2xl' onChange={(e) =>{
                    setCode(e.target.value);
                    code.trim().length === 0? setIsDisabled(true): setIsDisabled(false);
                }}/>
                <input type="number" className='h-14 w-14 border rounded-xl no-spinner text-center text-2xl' onChange={(e) =>{
                    setCode(e.target.value);
                    code.trim().length === 0? setIsDisabled(true): setIsDisabled(false);
                }}/>
                <input type="number" className='h-14 w-14 border rounded-xl no-spinner text-center text-2xl' onChange={(e) =>{
                    setCode(e.target.value);
                    code.trim().length === 0? setIsDisabled(true): setIsDisabled(false);
                }}/>
                <input type="number" className='h-14 w-14 border rounded-xl no-spinner text-center text-2xl' onChange={(e) =>{
                    setCode(e.target.value);
                    code.trim().length === 0? setIsDisabled(true): setIsDisabled(false);
                }}/>
                <input type="number" className='h-14 w-14 border rounded-xl no-spinner text-center text-2xl' onChange={(e) =>{
                    setCode(e.target.value);
                    code.trim().length === 0? setIsDisabled(true): setIsDisabled(false);
                }}/>
            </div>
            <a href="/resetsuccess" className={`mt-6 border px-2 py-3 rounded-lg bg-[#7F56D9] text-white hover:bg-[#463272] text-center ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`} onClick={disableButton}>Verify code</a>
            <div className='mt-4'>Haven't received the code? <a href="/forgotpass" className='text-[#7F56D9] underline'>Resend</a></div>
        </div>
    </div>
  )
}

export default otp