import React from 'react'
import MainSideBar from '../../../components/sidebar/MainSideBar'
import TeamsPageTables from './TeamsPageTables'

const OpenTeamDetail = ({NaviagteBacktoTeams ,setActivePage}) => {
  return (
    <div>
       
         {/* HeaderBar */}

      <div className="flex justify-between   -mt-[21px] -ml-8 border-b-2 items-center h-[60px] bg-white lg:w-[calc(100vw-70px)] ">
        <div className="flex gap-3 mx-11 mt-1 text-[15px] ">
          <p 
           onClick={() => setActivePage("home")}
          className="font-normal cursor-pointer ">Home</p>
          <img
            src="/list/arrow.png"
            className="h-[11px] w-auto mt-1"
            alt="arrow"
          />
          <p
           onClick={NaviagteBacktoTeams}
          className="font-normal cursor-pointer">Teams</p>
           <img
            src="/list/arrow.png"
            className="h-[11px] w-auto mt-1"
            alt="arrow"
          />
           <p className="font-semibold  text-[#4b5563]">Vishal Dharankar</p>
      
        </div>
        <div>
          <img src="/list/bell.png" className="h-[40px] w-auto mr-6" />
        </div>
      </div>
    
         {/* Profile Section */}
          
          <div className='flex items-start p-6 gap-4'>
              <div>
                <img src='/list/profile2.png' className='h-[50px] w-auto' />
              </div>
              {/* Second Div */}
              <div className='mt-3'>
                <h1 className='text-[20px] font-semibold'>Vishal Dharankar </h1>
                <div className='flex justify-between items-center mt-3 gap-32'>
                    <div>
                        <p className='font-medium text-[12px] text-[#b194d3]'>Designation</p>
                        <p className='font-normal text-sm mt-2'>Software Engineer</p>
                    </div>
                     <div>
                        <p className='font-medium text-[12px] text-[#b194d3]'>Email</p>
                        <p className='font-normal text-sm mt-2'>vishal@kritrim-ai.com</p>
                    </div>
                </div>
              </div>
          </div>
    
           {/* Line */}

          <div className='max-w-full mx-4  bg-[#cfbee3] h-[1px]'></div>
  
         {/* Table and buttons to switch between components */}
          
          <TeamsPageTables/>

    </div>
  )
}

export default OpenTeamDetail