import React from 'react'

const ViewAllList = () => {
  return (
    <div>
   
                   <div className="overflow-x-auto p-4 mt-6">
  <table className="table-fixed border border-[#e0d5ee] w-full min-h-[514px]">
    {/* head */}
    <thead>
      <tr className="bg-[#f3eef8] text-[14px] h-[40px] text-[#4b5563] font-semibold">
        <th className="border border-[#e0d5ee]">Date</th>
        <th className="border border-[#e0d5ee]">List</th>
        <th className="border border-[#e0d5ee]">Total Amount</th>
        <th className="border border-[#e0d5ee]">Status</th>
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
        <td className="border border-[#e0d5ee]">active</td>
      </tr>
      {/* row 2 */}
      <tr className='text-center'>
        <td className="border border-[#e0d5ee]">21/07/2025</td>
        <td className="border border-[#e0d5ee]">Snacks</td>
        <td className="border border-[#e0d5ee] text-[#6d28d9] cursor-pointer">
          Rs.2000
        </td>
        <td className="border border-[#e0d5ee]">Closed</td>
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
  <div className="flex justify-center  items-center gap-6 mt-4 text-sm cursor-pointer text-[#4b5563]">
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

    </div>
  )
}

export default ViewAllList