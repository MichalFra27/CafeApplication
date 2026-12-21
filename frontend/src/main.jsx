import { createRoot } from 'react-dom/client'
import Car from './components/Vehicle.jsx'
import Customers from './components/Customers.jsx'
import MyForm from './components/Menu.jsx'
import App from './App.jsx'
import "./index.css";

function Module({name, credits}) {
  return <h1>Module name:{name} Credits:{credits}</h1>
}


createRoot(document.getElementById('root')).render(
  <>
  <App />
  </>
) 
