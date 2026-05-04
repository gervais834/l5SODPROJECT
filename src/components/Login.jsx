  
import { useState } from "react";
function Login(){
    const [formData,setFormData] = useState(
        {
            username:"",
            email:"",
            password:""
        }
    )
    function handleChange(e){

        setFormData(prev=>(
            {...prev,[e.target.name]:e.target.value}
            
        ))
        console.log(formData.username)
    }

    function handleSubmit(e){
const res=
        console.log("Submitted")
        e.preventDefault()

    }
    
 return (
        <div className="flex items-center justify-center bg-gray-400 min-h-screen">
            <div className="bg-black text-white text-xl p-6 rounded-xl min-h-screen ">
                <h1 className="mb-40 text-center text-[40px] font-bold">Welcome to Register Form</h1>
                <form   method="post " onSubmit={handleSubmit} className="pl-5  pr-5 grid grid-cols-2 gap-4">
                    <label htmlFor="username"  className="text-white-800 text-4xl font-bold">Username</label>
                    <input type="text" value={formData.username} onChange={handleChange} id="username" name="username" placeholder="Enter username"className="bg-white h-10 hover:bg-gray-300 text-black font-bold border-0 rounded text-center"/>
                     <label htmlFor="email"className="text-white-800 text-4xl font-bold">Email</label>
                    <input type="email" onChange={handleChange} value={formData.email} id="email" name="email" placeholder="Enter Email" className="bg-white hover:bg-gray-300 h-10 text-black font-bold border-0 rounded text-center"/>
                     <label htmlFor="password"   className="text-white-800 text-4xl font-bold">password</label>
                    <input type="password" onChange={handleChange} name="password" value={formData.password} id="password" placeholder="Enter Password" className="bg-white hover:bg-gray-300 h-10 text-black font-bold border-0 rounded text-center"/>
                    <button  className="bg-blue-600 hover:bg-blue-800 mt-20 ml-40 w-full h-10 rounded">register</button>

                </form>
                <p>
                    username:{formData.username} 
                    <br />
                    email:{formData.email}
                    <br />
                    password:{formData.password}
                </p>

            </div>



        </div>
    )
}


export default Login;