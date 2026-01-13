import React, { useState } from 'react'

const NewPassword = () => {
  const [showPassword,setShowPassword] = useState(false);
  const [confirmShowPassword, setConfirmShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [isDisabled, setIsDisabled] = useState(true);   

  function handlePasswordChange() {
     if (password.trim().length === 0) {
        setIsDisabled(true);
        return;
     }  
     console.log(password);
     setPassword("");
}

  function passwordVisible() {
    setShowPassword(true);
  }

  function passwordInvisible() {
    setShowPassword(false);
  }

  function confirmPasswordVisible() {
    setConfirmShowPassword(true);
  }

  function confirmPasswordInvisible() {
    setConfirmShowPassword(false);
  }

  return (
    <div className='flex items-center justify-center h-screen'>
        <div className='w-96 px-5 flex flex-col justify-center  rounded-lg py-8 shadow-[8px_8px_40px_rgba(0,0,0,0.1)]'>
            <span className='font-bold text-2xl text-[#7f56d9]'>Set New Password</span>
        <p className='text-gray-500'>Please enter your new password below.</p>
        <div className='flex flex-col'>
            <div className='mt-5'>
                <label className='block text-gray-700 mb-2 text-[17px] font-semibold'>Password</label>
                <div className='mt-3 flex border rounded-lg justify-between items-center pr-2'> 
            <input type={showPassword ? "text" : "password"} id="newPassword" className='w-full px-3 py-2  rounded-lg outline-none' placeholder='Enter your new password' required onChange={(e) =>
                {
                    setPassword(e.target.value);
                    handlePasswordChange();
                }
            }/>
            <button
                onMouseEnter={passwordVisible}
                onMouseLeave={passwordInvisible}
              >
                <i className={`fas ${showPassword? "fa-eye-slash": "fa-eye"} cursor-pointer opacity-60 `}></i>
              </button>
        </div>
            </div>
        <div className='mt-5'>
            <label className='block text-gray-700 mb-2 text-[17px] font-semibold'>Confirm Password</label>
            <div className=' mt-3 flex border rounded-lg justify-between items-center pr-2'> 
            <input type={confirmShowPassword? "text" : "password"} id="confirmPassword"  className='w-full px-3 py-2 rounded-lg outline-none' placeholder='Re-enter password' required onChange={(e) =>
                {
                    setPassword(e.target.value);
                    handlePasswordChange();
                }
            }/>
            <button
                onMouseEnter={confirmPasswordVisible}
                onMouseLeave={confirmPasswordInvisible}
              >
                <i className={`fas ${confirmShowPassword? "fa-eye-slash": "fa-eye"} cursor-pointer opacity-60 `}></i>
              </button>
        </div>
        </div>
        </div>
        <button className='w-full  bg-[#7F56D9] text-white py-2 rounded-lg hover:bg-[#463272]  mt-10' onClick={handlePasswordChange} type='submit'><a href="/login">Update password</a></button>
        </div>
    </div>
  )
}

export default NewPassword