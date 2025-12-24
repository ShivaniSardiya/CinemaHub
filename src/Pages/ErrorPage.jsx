import { NavLink, useNavigate, useRouteError } from "react-router-dom"
import notFoundImg from "../assets/404_Animation.gif"

export const ErrorPage = () => {

    const error = useRouteError();
    const navigate = useNavigate();

    const handleGoBack = () => {
        navigate(-1);
    };
    
    if(error.status === 404){
       return(
        <section className="min-h-screen flex flex-col justify-center items-center ">
            <div className="text-center px-4">
                <figure>
                    <img src={notFoundImg} alt="404 Page" className="w-72 mx-auto" />
                </figure>
                <div className="space-y-2">
                    <p className="text-lg font-semibold text-gray-700">
                        The Page you were looking for could not be found
                    </p>
                    <p className="text-blue-600 hover:underline cursor-pointer">... Back to previous Page</p>
                </div>
            </div>
            {/* <NavLink to="/" className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-red-500 transition-colors duration-300 inline-block mt-4">Go Back To HomePage</NavLink> */}
            <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-red-500 transition-colors duration-300 inline-block mt-4"  onClick={handleGoBack}>Go Back</button>
        </section>
      )
    }

    console.log(error);

    return <h1>The Page you are looking does not exist</h1>
    
   
}