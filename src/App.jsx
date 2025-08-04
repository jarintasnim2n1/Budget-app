
import './App.css'
import {Wallet} from 'lucide-react';
import Balance from './components/Balance';
import AddTransaction from './components/addTransaction';
import TransactionList from './components/TransactionList';
import { BudgetProvider } from './context/BudgetContext';
function App() {


  return (
    <BudgetProvider>
      <div className='min-h-screen bg-[url("./image/shutterstock.jpg")] bg-no-repeat bg-center bg-fixed bg-cover'>
          <div className='flex item-center justify-center gap-3 pt-4'>
             <Wallet size={32} className="text-orange-300 mt-3 "/>
             <h1 className='text-5xl font-bold text-white'>Budget App</h1>
          </div>
         <div className="w-[90%] bg-[rgba(83,172,175,0.51)] absolute h-[87vh]  rounded-[1.9rem] bg-center p-5 left-[5%] top-[10%]">
         <Balance/>
         <AddTransaction/>
         <TransactionList/>
         </div>
      </div>
    </BudgetProvider>
  )
}

export default App
