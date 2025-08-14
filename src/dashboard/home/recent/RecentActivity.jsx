import React from "react";
import Btn1 from "../../../components/buttons/Btn1";

const RecentActivity = () => {
  return (
    <div className="flex justify-between  3xl: w-[1400px] p-5 ">
      {/* Recent List */}
      <div>
        <div className="flex justify-between items-center mb-3 ">
          {" "}
          <h1 className="text-[16px] font-medium">Recent List </h1>
          <button>
            <Btn1 />
          </button>
        </div>

        <div>
          <div className="overflow-x-auto ">
            <table className="table border-2 border-[#662caa4d] h-[240px] w-[567px]">
              {/* head */}
              <thead>
                <tr className="bg-[#f5f5f5] text-[14px] font-semibold">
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
        <div className="flex justify-between items-center mb-3">
          {" "}
          <h1 className="text-[16px] font-medium">Recent Activity </h1>
          <button>
            <Btn1 />
          </button>
        </div>

        <div>
          <div className="overflow-x-auto">
            <table className="table border-2 border-[#662caa4d] w-[630px] h-[239px]">
              {/* head */}
              <thead>
                <tr className="bg-[#f5f5f5] text-[14px] font-semibold">
                  <th>12.00 pm</th>
                  <th>Harsh Logged Rs.1000/-  <br/>For “Cab” in “Channai Trip” List </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {/* row 1 */}
                <tr>
                  <td>12.00 pm</td>
                  <td>Harsh Logged Rs.1000/-  <br/>For “Cab” in “Channai Trip” List</td>
                </tr>
                {/* row 2 */}
                <tr>
              <td>12.00 pm</td>
                  <td>Harsh Logged Rs.1000/-  <br/>For “Cab” in “Channai Trip” List</td>
   </tr>
                {/* row 3 */}
                <tr>
                <td>12.00 pm</td>
                  <td>Harsh Logged Rs.1000/-  <br/>For “Cab” in “Channai Trip” List</td>
    </tr>
                {/* row 4 */}

                <tr>
              <td>12.00 pm</td>
                  <td>Harsh Logged Rs.1000/-  <br/>For “Cab” in “Channai Trip” List</td>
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
