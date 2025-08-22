import React from "react";
import Btn1 from "../../../components/buttons/Btn1";

const RecentActivity = () => {
  return (
    <div className="flex  flex-col justify-start   lg:flex-row lg:justify-between gap-14 3xl:w-[1400px] p-5 ">
      {/* Recent List */}
      <div>
        <div className="flex justify-between max-w-[568px] items-center mb-3 ">
          {" "}
          <h1 className="text-[16px] text-[#662caa] font-light">Recent List </h1>
          <button>
            <Btn1 />
          </button>
        </div>

        <div>
          <div className="overflow-x-auto ">
            <table className="table border-2 border-[#e0d5ee] h-[240px] w-[567px]">
              {/* head */}
              <thead>
                <tr className="bg-[#f3eef8] text-[14px] text-[#4b5563] font-semibold">
                  <th>Product Name</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {/* row 1 */}
                <tr>
                  <td>Product 1</td>
                  <td>Rs.1000</td>
                </tr>
                {/* row 2 */}
                <tr>
                  <td>Product 2</td>
                  <td>Rs.2000</td>
                </tr>
                {/* row 3 */}
                <tr>
                  <td>Product 3</td>
                  <td>Rs.3000</td>
                </tr>
                {/* row 4 */}

                <tr>
                  <td>Product 4</td>
                  <td>Rs.4000</td>
                </tr>
                {/* row 5 */}

                <tr>
                  <td>Product 5</td>
                  <td>Rs.5000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex justify-between  max-w-[628px] items-center mb-3">
          {" "}
          <h1 className="text-[16px] text-[#662caa] font-light">Recent Activity </h1>
          <button>
            <Btn1 />
          </button>
        </div>

        <div>
          <div className="overflow-x-auto">
            <table className="table border-2 border-[#e0d5ee] w-[630px] h-[239px]">
              {/* head */}
              <thead>
                
              </thead>
              <tbody className="bg-white font-normal text-[#4b5563]">
                {/* row 1 */}
                <tr>
                  <td>12.00 pm</td>
                  <td ><p className="flex gap-2 "> <p>Harsh Logged </p> <p className="text-customPurple"> Rs.1000/- </p> </p>
                   For <span className="font-semibold"> “Cab” </span> in <span className="font-semibold">“Channai Trip” </span> List</td>
                </tr>
                <tr>
                  <td>12.00 pm</td>
                  <td ><p className="flex gap-2 "> <p>Harsh Logged </p> <p className="text-customPurple"> Rs.1000/- </p> </p>
                   For <span className="font-semibold"> “Cab” </span> in <span className="font-semibold">“Channai Trip” </span> List</td>
                </tr>
                {/* row 2 */}
                <tr>
                  <td>12.00 pm</td>
                  <td ><p className="flex gap-2 "> <p>Harsh Logged </p> <p className="text-customPurple"> Rs.1000/- </p> </p>
                   For <span className="font-semibold"> “Cab” </span> in <span className="font-semibold">“Channai Trip” </span> List</td>
                </tr>
                {/* row 3 */}
               <tr>
                  <td>12.00 pm</td>
                  <td ><p className="flex gap-2 "> <p>Harsh Logged </p> <p className="text-customPurple"> Rs.1000/- </p> </p>
                   For <span className="font-semibold"> “Cab” </span> in <span className="font-semibold">“Channai Trip” </span> List</td>
                </tr>
                {/* row 4 */}
 
              <tr>
                  <td>12.00 pm</td>
                  <td ><p className="flex gap-2 "> <p>Harsh Logged </p> <p className="text-customPurple"> Rs.1000/- </p> </p>
                   For <span className="font-semibold"> “Cab” </span> in <span className="font-semibold">“Channai Trip” </span> List</td>
                </tr>

               
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentActivity;
