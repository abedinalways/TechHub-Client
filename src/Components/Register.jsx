import React, { useState } from 'react';
import { LuSquareUserRound } from 'react-icons/lu';
import { FaEye } from 'react-icons/fa';
import { PiEyeClosedBold } from 'react-icons/pi';
import { motion } from 'framer-motion';
import { Link } from 'react-router';

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = e => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photoURL = form.photoURL.value;
    const password = form.password.value;
    console.log(name, email, photoURL, password);
  };

  return (
    <motion.div
      className="p-[2px] rounded-xl bg-gradient-to-r from-orange-500 via-green-500 to-blue-500 w-fit mx-auto"
      animate={{
        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'linear',
      }}
      style={{ backgroundSize: '200% 200%' }}
    >
      <form
        onSubmit={handleLogin}
        className="bg-blue-200 font-[sora] dark:bg-gray-900 rounded-xl p-6 w-80 space-y-2 text-gray-700 relative"
      >
        <div className="flex flex-col justify-center items-center gap-2 text-purple-700 text-2xl font-bold">
          <LuSquareUserRound size="40px" />
          <h2>Create Account</h2>
        </div>

        <div>
          <label className="label">Name</label>
          <input
            name="name"
            type="text"
            className="input input-bordered w-full"
            placeholder="Enter Your Name"
            required
          />
        </div>

        <div>
          <label className="label">Photo URL</label>
          <input
            name="photoURL"
            type="text"
            className="input input-bordered w-full"
            placeholder="Enter Your Photo URL"
          />
        </div>

        <div>
          <label className="label">Email</label>
          <input
            name="email"
            type="email"
            className="input input-bordered w-full"
            placeholder="Enter Your Email"
            required
          />
        </div>

        <label className="label">Password</label>
        <input
          name="password"
          type={showPassword ? 'text' : 'password'}
          className="input input-bordered w-full"
          placeholder="Enter Your Password"
          required
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-8 top-92 text-gray-500"
        >
          {showPassword ? (
            <PiEyeClosedBold size="18px" />
          ) : (
            <FaEye size="18px" />
          )}
        </button>
        <div className="divider text-green-400">OR</div>
        <button className="btn w-full bg-blue-600 text-white border-[#e5e5e5]">
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Sign Up with Google
        </button>
 <button className="btn btn-neutral w-full mt-4">
          Sign Up
        </button>
        <p className='text-xs text-center'>Already Sign Up? Please <Link to='/login' className='underline'>Login</Link></p>
      </form>
    </motion.div>
  );
};

export default Register;
