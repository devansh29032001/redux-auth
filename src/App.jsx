import React, { useState } from 'react'
import {register,login,logout} from './store/reducers/authSlice'
import { useDispatch, useSelector } from 'react-redux';
function App() {
  const dispatch = useDispatch();
  const {user,isAuthenticated} = useSelector((state)=>state.auth);
  console.log(user,isAuthenticated);
  const [form,setForm]=useState({name:"",email:"",password:""});

  const handleChange=(e)=>setForm({...form,[e.target.name]:e.target.value});
  return (
    <div className='p-5 text-center'>
       {!isAuthenticated ? (
        <>
          <h1 className="text-xl font-bold">Register</h1>
           <input type="text" name="name" placeholder="Name" onChange={handleChange} className="border p-1 m-1" />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} className="border p-1 m-1" />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} className="border p-1 m-1" />
           <br />
          <button onClick={()=>dispatch(register(form))} className="bg-blue-500 text-white p-2 m-2 rounded">Register</button>
          <button onClick={()=>dispatch(login(form))} className="bg-green-500 text-white p-2 m-2 rounded">Login</button>
        </>
       ):<>
       <>
          <h2 className="text-lg font-bold">Welcome, {user?.name}</h2>
          <button onClick={() => dispatch(logout())} className="bg-red-500 text-white px-3 py-1">Logout</button>
        </>
       </>}
    </div>
  )
}

export default App
