import { Trash2 } from 'lucide-react'
import React from 'react'
import { useBudget } from '../context/BudgetContext'

const TransactionList = () => {
    const {transactions, deleteTransaction}= useBudget();
  return (
    <div className='border-blue rounded-lg shadow-md'>
        <div className='overflow-x-auto'>
            <table className='w-full'>
                <thead className='bg-gray-700/50  '>
                    <tr >
                        <th className="px-6 p-2 text-left text-xs font-medium text-gray-200 uppercase tracking-wide">
                             Date
                        </th>
                        <th className="px-6 text-left text-xs font-medium text-gray-200 uppercase tracking-wide">
                             Description
                        </th>
                        <th className="px-6 text-left text-xs font-medium text-gray-200 uppercase tracking-wide">
                             Category
                        </th>
                        <th className="px-6 text-left text-xs font-medium text-gray-200 uppercase tracking-wide">
                             Amount
                        </th>
                        <th className="px-6 text-left text-xs font-medium text-gray-200 uppercase tracking-wide">
                             Action
                        </th>
                    </tr>
                </thead>
                <tbody className='divide-y divide-gray-200 '>
                  {transactions.map((transaction)=>{
                    return(
                          <tr key={transaction.id}>
                        <td className='font-semibold px-6 py-2 whitespace-nowrap '>{new Date(transaction.date).toLocaleDateString()}</td>
                        <td className='font-semibold px-6 py-2 whitespace-nowrap '>{transaction.description}</td>
                        <td className='font-semibold px-6 py-2 whitespace-nowrap '>{transaction.category}</td>
                        <td className={`font-semibold px-6 py-2 whitespace-nowrap ${transaction.type ==="expenses"? 'text-red-800': 'text-green-800'}`}> {transaction.amount}</td>
                        <td className='px-6 py-2 whitespace-nowrap '><button className='text-red-500 hover:text-red-700 ' onClick={()=> deleteTransaction(transaction.id)}> <Trash2 className='size-5   mt-1' /> </button> </td>
                    </tr>
                    );
                  })}
                </tbody>
            </table>
        </div>
    </div>
  )
}

export default TransactionList