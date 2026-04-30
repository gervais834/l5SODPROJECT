import { createPortal } from "react-dom";


function Model(){

    return createPortal(
        <div className=" flex flex-col bg-green-500 h-90 w-90 rounded ml-50 mt-15 shadow-2xl shadow-black">
            <h1 className=" ml-5 mt-5 text-xl">Welcome to our Portal</h1>
            <button className="bg-red-500 hover:bg-red-600 w-30 h-10 ml-50 rounded mt-70" >close</button>

        </div>,

        document.getElementById("model")



    )
}

export default Model