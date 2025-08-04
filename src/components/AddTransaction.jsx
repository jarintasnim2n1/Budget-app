import React, { useState } from 'react'
import { useBudget } from '../context/BudgetContext';
const categories =[
  "Salary", "Freelance", "Investments", "Food", "Transport","Entertainment","Bills", "Shopping", "Others",
];
const AddTransaction = () => {
  const {transactions, addTransaction}= useBudget();
  const [formData, setFormData]= useState({
    description:"", amount:"", type:"expense", category:"other",
  });
  const handleSubmit= (e) =>{
    e.preventDefault();
    if(!formData.description || !formData.amount)return;
    addTransaction({
      description: formData.description,
      amount: parseFloat(formData.amount),
      type: formData.type, 
      category: formData.category,
    })
    setFormData({
       description:"", amount:"", type:"expense", category:"other",
    })
  };
  return (
   
    <form onSubmit={handleSubmit} className='border p-6 rounded-lg shadow-md mb-8'>
     <h2 className='text-2xl font-bold text-center mb-4 uppercase'>Add New Transaction</h2>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
       <div >
         <label className='block text-lg font-medium text-black mb-1'>Description</label>
         <input type='text' value={formData.description} onChange={(e)=>setFormData({...formData, description:e.target.value})} placeholder='Enter your description...' className='w-full p-2 border border-blue-200 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-0' autoComplete='off'/>
        
       </div>
       <div >
         <label className='block text-lg font-medium text-black mb-1'>Amount</label>
         <input type='number'onChange={(e)=>setFormData({...formData, amount:e.target.value})}  value={formData.amount} placeholder='Enter your Amount...' className='w-full p-2  border border-blue-200 w-[200px] rounded-md focus:ring-blue-500 focus:border-blue-500 outline-0' autoComplete='off'/>
      
       </div>
       <div >
         <label className='block text-lg font-medium text-black mb-1'>Type</label>
        <select value={formData.type} onChange={(e)=>setFormData({...formData, type:e.target.value})}  className='w-full p-2 border border-blue-200 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-0'>
          <option value="expenses" >Expenses</option>
          <option value="Income">Income</option>
        </select>
       </div>
       <div >
         <label className='block text-lg font-medium text-black mb-1'>Category</label>
        <select onChange={(e)=>setFormData({...formData, category:e.target.value})}  className='w-full p-2 border border-blue-200 rounded-md focus:ring-blue-500 focus:border-blue-500 outline-0'>
          {
            categories.map((cat)=>{
              return(
              <option value={cat} key={cat} >{cat}</option>
              )
            })
          }
       
        </select>
       </div>
      </div>
       <button className='mt-4 -ml-12 w-[200px] relative left-[50%] bg-blue-600 text-white py-2 font-bold rounded-md hover:bg-blue-700  flex item-center justify-center'>Add Transaction</button>
    </form>
   
   
  )
}

export default AddTransaction