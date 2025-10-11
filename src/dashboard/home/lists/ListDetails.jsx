import React from "react";

const ListDetails = ({ expenses, list }) => {
  return (
    <div className="flex items-center gap-5">
      {/* LEFT: Table */}
      <div className="overflow-x-auto p-4 mt-6">
        <table className="table-fixed border border-[#e0d5ee] w-[762px] h-[514px]">
          <thead>
            <tr className="bg-[#f3eef8] text-[14px] h-[40px] text-[#4b5563] font-semibold">
              <th className="border border-[#e0d5ee]">Date</th>
              <th className="border border-[#e0d5ee]">Category</th>
              <th className="border border-[#e0d5ee]">Amount</th>
              <th className="border border-[#e0d5ee]">Logged By</th>
            </tr>
          </thead>
          <tbody className="bg-white text-[14px] text-[#4b5563]">
            {expenses.length > 0 ? (
              expenses.map((exp) => (
                <tr key={exp.id} className="text-center">
                  <td className="border border-[#e0d5ee]">
                    {exp.created_at
                      ? new Date(exp.created_at).toLocaleDateString("en-GB")
                      : "—"}
                  </td>
                  <td className="border border-[#e0d5ee]">{exp.categoryName}</td>
                  <td className="border border-[#e0d5ee]">Rs.{exp.amount}</td>
                  <td className="border border-[#e0d5ee]">{exp.username}</td>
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
                  <td className="border border-[#e0d5ee]">&nbsp;</td>
                  <td className="border border-[#e0d5ee]">&nbsp;</td>
                  <td className="border border-[#e0d5ee]">&nbsp;</td>
                  <td className="border border-[#e0d5ee]">&nbsp;</td>
                </tr>
              ))}
          </tbody>
        </table>

        {/* Pagination footer */}
        <div className="flex justify-end items-center gap-6 mt-4 text-sm cursor-pointer text-[#4b5563]">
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

      {/* RIGHT: Details card */}
      <div className="w-[499px] border border-[#e0d5ee] h-[514px]">
        <div className="h-[77px] bg-[#f3eef8] flex justify-between items-center px-7">
          <h2 className="text-[16px] font-semibold text-[#374151]">Details</h2>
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
            <span>—</span>
            <span className="font-semibold">
              Rs.{expenses[0]?.amount ?? list.totalSpent ?? 0}/-
            </span>
          </div>

          <div className="grid grid-cols-3 text-center items-center">
            <span>By User</span>
            <span>—</span>
            <span className="font-semibold">{expenses[0]?.username ?? "—"}</span>
          </div>

          <div className="grid grid-cols-3 text-center items-center">
            <span>Category</span>
            <span>—</span>
            <span className="font-semibold">
              {expenses[0]?.categoryName ?? "—"}
            </span>
          </div>

          <div className="grid grid-cols-3 text-center items-center">
            <span>Description</span>
            <span>—</span>
            <span className="font-semibold">
              {expenses[0]?.details ?? "—"}
            </span>
          </div>

          <div className="grid grid-cols-3 text-center items-center">
            <span>Type</span>
            <span>—</span>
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
