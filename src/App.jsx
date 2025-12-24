import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import { Home } from "./Pages/Home";
import { About } from "./Pages/About";
import { Movie } from "./Pages/Movie";
import { Contact, contactData } from "./Pages/Contact";
import AppLayout from "./Component/Layout/AppLayout";
import { ErrorPage } from "./Pages/ErrorPage";
import Login from "./LogIn/LogIn";
import Dashboard from "./LogIn/Dashboard";
import { getMovieData } from "./API/GetAPIData";
import { MovieDetails } from "./Component/UI/MovieDetails";
import { getMovieDetails } from "./API/GetMovieDetails";

const App = () => {

  const router = createBrowserRouter([

    {
      path: "/",
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children:[
           {
             path: "/",
             element: <Home />
           },
           { 
             path: "/about",
             element: <About />
           },
           {
             path: "/movie",
             element: <Movie />,
             loader: getMovieData,
           },
           {
             path: "/movie/:id",
             element: <MovieDetails />,
             loader: ({ params }) => getMovieDetails(params),
           },
           {
             path: "/contact",
             element: <Contact />,
             action: contactData,
           },
      ]
    },

  ]);


  // const router = createBrowserRouter(
  //   createRoutesFromElements(
  //     <Route> 
  //        <Route path="/" element={<Home />} />
  //        <Route path="/about" element={<About/>} />
  //        <Route path="/movie" element={<Movie />} />
  //        <Route path="/contact" element={<Contact />} />
  //     </Route>
  //   )
  // );



  // --------Log In  Data --------------

  // const router = createBrowserRouter(
  //   createRoutesFromElements(
  //       <Route>
  //       <Route path="/" element={<Login />} />
  //       <Route path="/dashboard" element={<Dashboard />} />
  //     </Route>
  //   )
  // )



  return <RouterProvider router={router}/>
}

export default App;