
import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import About from './component/About';
import Welcome from './component/Welcome';
import Contact from './component/Contact';
import Home from './component/Home';
import Services from './component/Services';
import Error from './component/Error';
import Template from './component/Template';

const App = () => {
  const router=createBrowserRouter([
    {
      path:"/",
      element:<Template />,
      children:[
      {
        path:"/",
        element:<Home />
      },
      {
        path:"/Services",
        element:<Services />
      },
      {
        path:"/Contact",
        element:<Contact />
      },
      {
        path:"/About",
        element:<About />
      },
      {
        path:"/Welcome/:userName",
        element:<Welcome />
      },
      {
        path:"/*",
        element:<Error />
      }
    ]
      }
    
  ])
  return (
    <RouterProvider router={router} />
  )
}

export default App