import React from 'react'
import MainSideBar from '../../../components/sidebar/MainSideBar'

const OpenList = ({ handleListclick ,setActivePage}) => {
  return (
    <div>

      {/* HeaderBar */}

      <div className="flex justify-between -mt-[21px] -ml-8 border-b-2 items-center h-[60px] bg-white w-[calc(100vw-70px)] ">
        <div className="flex gap-3 mx-11 mt-1 text-[15px] ">
          <p
           onClick={() => setActivePage("home")}
          className="font-normal cursor-pointer ">Home</p>
          <img
            src="/list/arrow.png"
            className="h-[11px] w-auto mt-2"
            alt="arrow"
          />
          <p 
           onClick={ handleListclick}
          className="font-semibold text-[#4b5563] cursor-pointer">Lists</p>
           <img
            src="/list/arrow.png"
            className="h-[11px] w-auto mt-2"
            alt="arrow"
          />
           <p className="font-semibold text-[#4b5563]">Chennai Trip</p>

        </div>
        <div>
          <img src="/list/bell.png" className="h-[40px] w-auto mr-6" />
        </div>
      </div>

       {/* Status Total buget Dated Last Dated  */}
         
         <div className='flex gap-3 items-center p-4'>
          <h1 className='text-[28px] font-semibold'>Channai Trip -  </h1>  
          {/* Status */}
             <p className='bg-[#e4dbee] text-customPurple w-[110px] h-[30px] text-center  rounded-md text-[18px] font-medium'>Active</p>
         </div>
           
           <div className='flex items-center gap-20 p-4'>
           <div className='flex gap-2 text-[#4b5563]'>
            <p className='font-normal text-[15px]'>Total Cash : </p><p className='font-medium'>  Rs 25,000/-</p>
           </div>
             
              <div className='flex gap-2 text-[#4b5563]'>
            <p className='font-normal text-[15px]'>Budget : </p><p className='font-medium'>  Rs 10,000/-</p>
           </div>

            </div>  

              <div className='flex items-center gap-20 ml-4'>

             <div className='flex gap-2 text-[#4b5563] font-normal'>
            <p className=' text-[15px]'>Dated : </p><p > 25th July 2025</p>
           </div>
             <div className='flex gap-2 font-normal text-[#4b5563]'>
            <p className='text-[15px]'>Last Added : </p><p > 30th July 2025</p>
           </div>

           </div>

           {/* Purple Line  */}

             <div className='max-w-full mx-4 mt-3 bg-[#cfbee3] h-[1px]'></div>
           
             {/* Date ,Category , Ammount ,Logged By */}
               

 <div className='flex  items-center gap-5'>

           <div className="overflow-x-auto p-4 mt-6">
  <table className="table-fixed border border-[#e0d5ee] w-[762px] h-[514px]">
    {/* head */}
    <thead>
      <tr className="bg-[#f3eef8] text-[14px] h-[40px] text-[#4b5563] font-semibold">
        <th className="border border-[#e0d5ee]">Date</th>
        <th className="border border-[#e0d5ee]">Category</th>
        <th className="border border-[#e0d5ee]">Amount</th>
        <th className="border border-[#e0d5ee]">Logged By</th>
      </tr>
    </thead>
    <tbody className="bg-white text-[14px] text-[#4b5563]">
      {/* row 1 */}
      <tr className='text-center'>
        <td className="border border-[#e0d5ee]">27/07/2025</td>
        <td className="border border-[#e0d5ee]">Travel</td>
        <td className="border border-[#e0d5ee] text-[#6d28d9] cursor-pointer">
          Rs.1000
        </td>
        <td className="border border-[#e0d5ee]">Vishal</td>
      </tr>
      {/* row 2 */}
      <tr className='text-center'>
        <td className="border border-[#e0d5ee]">21/07/2025</td>
        <td className="border border-[#e0d5ee]">Snacks</td>
        <td className="border border-[#e0d5ee] text-[#6d28d9] cursor-pointer">
          Rs.2000
        </td>
        <td className="border border-[#e0d5ee]">Harsh</td>
      </tr>

      {/* empty rows to keep height consistent */}
      {Array.from({ length: 8 }).map((_, i) => (
        <tr key={i}>
          <td className="border border-[#e0d5ee]">&nbsp;</td>
          <td className="border border-[#e0d5ee]"></td>
          <td className="border border-[#e0d5ee]"></td>
          <td className="border border-[#e0d5ee]"></td>
        </tr>
      ))}
    </tbody>
  </table>

  {/* Pagination footer */}
  <div className="flex justify-end  items-center gap-6 mt-4 text-sm cursor-pointer text-[#4b5563]">
    <button>{"<"}</button>
    <span className="px-2 font-semibold">1</span>
    <span>2</span>
    <span>3</span>
    <span>...</span>
    <span>9</span>
    <span>10</span>
    <button>{">"}</button>
  </div>
</div>
   
         
           

       <div className="w-[499px] border border-[#e0d5ee] h-[514px]">
  {/* Header */}
  <div className="h-[77px] bg-[#f3eef8] flex justify-between items-center px-7">
    <h2 className="text-[16px] font-semibold text-[#374151]">Details</h2>
    <span className="text-[14px] text-customPurple">20th July 2025</span>
  </div>

  {/* Content */}
  <div className="text-[#4b5563] text-[12px] p-7 flex flex-col gap-6">
    {/* Rows */}
    <div className="grid grid-cols-3 text-center items-center">
      <span>Amount</span>
      <span>—</span>
      <span className="font-semibold">Rs.25,000/-</span>
    </div>

    <div className="grid grid-cols-3 text-center items-center">
      <span>By User</span>
      <span>—</span>
      <span className="font-semibold">Vishal</span>
    </div>

    <div className="grid grid-cols-3 text-center items-center">
      <span>Category</span>
      <span>—</span>
      <span className="font-semibold">Travel</span>
    </div>

    <div className="grid grid-cols-3 text-center items-center">
      <span>Description</span>
      <span>—</span>
      <span className="font-semibold">Ola lab services</span>
    </div>

    <div className="grid grid-cols-3 text-center items-center">
      <span>Type</span>
      <span>—</span>
      <span className="font-semibold">Automatic</span>
    </div>

    {/* Image */}
    <div className="flex flex-col gap-2 mt-4">
      <span>Image</span>
      <div className="border border-[#9ca3af] w-[200px] h-[120px]"></div>
    </div>
  </div>
</div>

    </div>



    </div>
  )
}

export default OpenList