import './App.css'
import Button from 'react-bootstrap/Button';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';

function App() {
  toast.success('Hello');
  return (
    <>
    <Button>Click Me</Button>
    <h1>Coming Soon...</h1>;
    <ToastContainer />
    </>
  )
}

export default App
