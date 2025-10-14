import React from "react";

const ListDetails = ({ expenses, list }) => {
  return (
    <div className="flex items-center gap-5">
      {/* LEFT: Table */}
      <div className="overflow-x-auto p-4 mt-6">
        <table className="table-fixed border border-[#662CAA33] w-[762px] h-[514px]">
          <thead>
            <tr className="bg-[#662CAA14] text-[14px] h-[40px] text-[#4B5563] font-semibold">
              <th className="border border-[#E6E6E6]">Date</th>
              <th className="border border-[#E6E6E6]">Category</th>
              <th className="border border-[#E6E6E6]">Amount</th>
              <th className="border border-[#E6E6E6]">Logged By</th>
            </tr>
          </thead>
          <tbody className="bg-white text-[14px] text-[#4B5563]">
            {expenses.length > 0 ? (
              expenses.map((exp) => (
                <tr key={exp.id} className="text-center text-[#4B5563]">
                  <td className="border border-[#E6E6E6]">
                    {exp.created_at
                      ? new Date(exp.created_at).toLocaleDateString("en-GB")
                      : "—"}
                  </td>
                  <td className="border border-[#E6E6E6]">{exp.categoryName}</td>
                  <td className="border border-[#E6E6E6] text-[#662CAA]">Rs.{exp.amount}</td>
                  <td className="border border-[#E6E6E6]">{exp.username}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center py-6 text-gray-500"
                >
                  No expenses found
                </td>
              </tr>
            )}

            {/* Empty rows to maintain height */}
            {expenses.length > 0 &&
              expenses.length < 10 &&
              Array.from({ length: 10 - expenses.length }).map((_, i) => (
                <tr key={`empty-${i}`}>
                  <td className="border border-[#E6E6E6]">&nbsp;</td>
                  <td className="border border-[#E6E6E6]">&nbsp;</td>
                  <td className="border border-[#E6E6E6]">&nbsp;</td>
                  <td className="border border-[#E6E6E6]">&nbsp;</td>
                </tr>
              ))}
          </tbody>
        </table>

        {/* Pagination footer */}
        <div className="flex justify-end items-center gap-6 mt-4 text-sm cursor-pointer text-[#4b5563]">
          <button><img src="/list/arrow.png" alt="back" className="h-3 w-2 scale-x-[-1]"/></button>
          <span className="px-2 font-semibold text-[#4B5563] border-b-1 ">1</span>
          <span className="text-[#4B5563]">2</span>
          <span className="text-[#4B5563]">3</span>
          <span className="text-[#4B5563]">...</span>
          <span className="text-[#4B5563]">9</span>
          <span className="text-[#4B5563]">10</span>
          <button><img src="/list/arrow.png" alt="back" className="h-3 w-2"/></button>
        </div>
      </div>

      {/* RIGHT: Details card */}
      <div className="border border-[#662CAA33] h-[515px] w-[499px] -mt-3 pb-1">
        <div className="h-[65px] bg-[#662CAA14] flex justify-between items-center px-7">
          <h2 className="text-[16px] font-semibold text-[#4B5563]">Details</h2>
          <span className="text-[14px] text-customPurple">
            {expenses[0]?.created_at
              ? new Date(expenses[0].created_at).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : list.created_at
              ? new Date(list.created_at).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "—"}
          </span>
        </div>

        <div className="text-[#4b5563] text-[12px] p-7 flex flex-col gap-6">
          <div className="grid grid-cols-3 text-center items-center">
            <span>Amount</span>
            <span className="text-[#4B5563]">—</span>
            <span className="font-semibold font-normal text-[#4B5563]">
              Rs.{expenses[0]?.amount ?? list.totalSpent ?? 0}/-
            </span>
          </div>

          <div className="grid grid-cols-3 text-center items-center">
            <span>By User</span>
            <span className="text-[#4B5563]">—</span>
            <span className="font-semibold">{expenses[0]?.username ?? "—"}</span>
          </div>

          <div className="grid grid-cols-3 text-center items-center">
            <span>Category</span>
            <span className="text-[#4B5563]">—</span>
            <span className="font-semibold">
              {expenses[0]?.categoryName ?? "—"}
            </span>
          </div>

          <div className="grid grid-cols-3 text-center items-center">
            <span>Description</span>
            <span className="text-[#4B5563]">—</span>
            <span className="font-semibold">
              {expenses[0]?.details ?? "—"}
            </span>
          </div>

          <div className="grid grid-cols-3 text-center items-center">
            <span>Type</span>
            <span className="text-[#4B5563]">—</span>
            <span className="font-semibold">Automatic</span>
          </div>

          <div className="flex flex-col gap-2 mt-4">
            <span>Image</span>
            <div className="border border-[#9ca3af] w-[200px] h-[120px]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListDetails;
