import React from 'react'
import { useForm } from 'react-hook-form';
import { login,logout } from './loginSlice';
import { useDispatch, useSelector } from 'react-redux';
const Login = () => {
  
  const dispatch = useDispatch();
  const { register, handleSubmit,reset, formState: { errors,isSubmitting } } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    dispatch(login({ username: data.username }));
    reset();
  };

  return (
    <div className='h-screen w-screen bg-black/80 flex items-center justify-center'>
      <div className='bg-white p-8 rounded-lg shadow-lg w-96'>
      <h2 className='text-3xl text-center font-bold text-black mb-2'>X-Emini</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='username'>Username</label>
            <input className='shadow appearance-none border border-zinc-700/60 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline' id='username' type='text' placeholder='Username' {...register('username', { required: { value: true, message: 'Please enter a username.' }, minLength: { value: 4, message: 'Username must be at least 4 characters long.' } })} />
            {errors.username && <span className='text-red-500 text-xs italic'>{errors.username.message}</span>}
          </div>
          <div className='mb-6'>
            <label className='block text-gray-700 text-sm font-bold mb-2' htmlFor='password'>Password</label>
            <input className='shadow  border border-zinc-700/60 rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline' id='password' type='password' placeholder='Enter your password' {...register('password', { required: { value: true, message: 'Please enter a password.' }, pattern: { value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, message: 'Password must be at least 8 characters long and contain at least one letter and one number.' } })} />
            {errors.password && <span className='text-red-500 text-xs italic'>{errors.password.message}</span>}
          </div>
          <button className='bg-black active:scale-90 transition-transform duration-200 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full' type='submit'>Sign In</button>
        </form>
      </div>
    </div>
  )
}

export default Login;