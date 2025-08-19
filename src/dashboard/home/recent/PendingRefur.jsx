import React from 'react'
import Btn1 from '../../../components/buttons/Btn1'
import ChartComponent from '../../../components/chart/ChartComponent'

const PendingRefur = () => {
  return (
    <div className='p-5 flex-col lg:flex-row flex justify-between  mb-3'>
            {/* Pending Reimbusment  */}
      <div>
        <div className="flex justify-between items-center mb-3 max-w-[567px]">
          {" "}
          <h1 className="text-[16px] text-[#662caa] font-light">Pending Reimbusment  </h1>
          <button>
            <Btn1 />
          </button>
        </div>

        <div>
          <div className="overflow-x-auto ">
            <table className="table border-2 border-[#e0d5ee] h-[319px] w-[567px]">
              {/* head */}
              <thead>
                <tr className="bg-[#f3eef8] text-[14px] text-[#4b5563] font-semibold">
                  <th>Name</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {/* row 1 */}
                <tr>
                  <td>Harsh Lokhande <br/>
                      “Channai Trip” List
                  </td>
                  <td>Rs.1000</td>
                </tr>
                {/* row 2 */}
                <tr>
                    <td>Harsh Lokhande <br/>
                      “Channai Trip” List
                  </td>
                  <td>Rs.2000</td>
                </tr>
                {/* row 3 */}
                <tr>
                  <td>Harsh Lokhande <br/>
                      “Channai Trip” List
                  </td>
                  <td>Rs.3000</td>
                </tr>
                {/* row 4 */}

                <tr>
                  <td>Harsh Lokhande <br/>
                      “Channai Trip” List
                  </td>
                  <td>Rs.4000</td>
                </tr>
                {/* row 5 */}

                <tr>
                   <td>Harsh Lokhande <br/>
                      “Channai Trip” List
                  </td>
                  <td>Rs.5000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

          {/* Expenses this weak */}

      <div >
       <h1 className='text-[16px] text-[#662caa] font-light mb-3'>Expenses This Week</h1>    
        <div className="outer-box">
      <ChartComponent />
    </div>
    </div>   

    </div>
  )
}

export default PendingRefur