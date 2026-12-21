import './App.css'

import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
import AppRoutes from './routes/AppRoutes';

function App() {
  
  return (
    <>
     <AppRoutes />
    <ToastContainer />
    </>
  )
}

export default App
