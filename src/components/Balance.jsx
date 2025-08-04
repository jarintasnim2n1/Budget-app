import { DollarSign } from 'lucide-react'
import React from 'react'
import { useBudget } from '../context/BudgetContext'

const Balance = () => {
  const {balance, income, expenses}= useBudget();
  return (
    <>
      <div className='grid grid-cols-1 p-3 mx-12 md:grid-cols-3 gap-8 mb-8'>
        <div className='bg-purple-400 p-2 rounded-lg w-[290px] shadow-md flex justify-between items-center'>
          <div className='flex item-center gap-2 mb-2'>
            <DollarSign size={25} className='text-white mt-[2px]' />
            <h2 className='text-xl font-bold '>Current Balance</h2>
          </div>
          <p className={`text-xl font-bold mt-[-4px] pr-1 ${balance >= 0? 'text-black': 'text-red-700'}`}>${balance.toFixed(2)}</p>
        </div>
        <div className='bg-green-400 p-2 rounded-lg w-[250px] shadow-md flex justify-between items-center'>
          <div className='flex item-center gap-2 mb-2'>
            <DollarSign size={25} className='text-white mt-[2px]' />
            <h2 className='text-xl font-bold '>Total Income</h2>
          </div>
          <p className='text-xl font-bold mt-[-4px] pr-2'>${income.toFixed(2)}</p>
        </div>
        <div className='bg-blue-400 p-2 rounded-lg w-[250px] shadow-md flex justify-between items-center'>
          <div className='flex item-center gap-2 mb-2'>
            <DollarSign size={25} className='text-white mt-[2px]' />
            <h2 className='text-xl font-bold '>Expense</h2>
          </div>
          <p className='text-xl font-bold mt-[-4px] pr-2'>${expenses.toFixed(2)}</p>
        </div>

      </div>
    </>
  )
}

export default Balance