import React, { useState } from 'react';
import MainSideBar from '../../../components/sidebar/MainSideBar';
import TeamsPageTables from './TeamsPageTables';
import RemoveUserModal from '../RemoveUserModal';
import { Link } from 'react-router-dom';
import Avatar from "react-avatar";

const OpenTeamDetail = ({ NaviagteBacktoTeams, setActivePage, selectedMember, ownerId }) => {
  const [showRemoveModal, setShowRemoveModal] = useState(false);

  const name = selectedMember?.name || "Unknown Member";
  const email = selectedMember?.email || "No Email";
  const designation = selectedMember?.role || "No Designation";
  const img = selectedMember?.img || "/list/profile2.png";
  const memberId = selectedMember?.user_id;
  const teamId = selectedMember?.team_id; // optional, only if you store it
  const listId = selectedMember?.list_id; // optional, only if you store it

  return (
    <div>
      {/* HeaderBar */}
      <div className="flex justify-between -mt-[21px] -ml-8 border-b-2 border-[#E4E4E4] items-center h-[65px] bg-white lg:w-[calc(100vw-70px)]">
        <div className="flex gap-3 mx-11 mt-1 text-[15px]">
          <p onClick={() => setActivePage("home")} className="font-light text-[#4B5563] cursor-pointer">
            Home
          </p>
          <img src="/list/arrow.png" className="h-[11px] w-auto mt-1" alt="arrow" />
          <Link to="/app/teams">
            <p onClick={NaviagteBacktoTeams} className="font-light text-[#4B5563]">
              Teams
            </p>
          </Link>
          <img src="/list/arrow.png" className="h-[10px] w-auto mt-1" alt="arrow" />
          <p className="font-semibold text-[#4b5563]">{name}</p>
        </div>
        <div>
          <img src="/list/bell.png" className="h-[40px] w-auto mr-6" />
        </div>
      </div>

      {/* Profile Section */}
      <div className="flex items-start p-6 gap-4">
        <div>
<Avatar
  name={name}
  size="50"
  round
  textSizeRatio={2.5}
  fgColor="black"
  maxInitials={2}
  colors={[
    "#fae0e1ff", "#daf3f8ff", "#d6f9e2ff", "#f4e8c5ff",
    "#ddddf0ff", "#f2c8f5ff", "#e4f8daff", "#eaf2fb",
    "#ddc0c6ff", "#f9f5ff"
  ]}
  className='border'
/>
        </div>
        <div className="mt-3 w-full">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-[20px] text-[#1A1F2C] font-semibold">{name}</h1>
              <div className="flex justify-between items-center mt-3 gap-32">
                <div>
                  <p className="font-medium text-[12px] text-[#662CAA80]">Designation</p>
                  <p className="font-normal text-[14px] text-[#4B5563] mt-1">{designation}</p>
                </div>
                <div>
                  <p className="font-medium text-[12px] text-[#662CAA80]">Email</p>
                  <p className="font-normal text-[14px] text-[#4B5563] mt-1">{email}</p>
                </div>
              </div>
            </div>

            {/* Remove User Button */}
            <button
              onClick={() => setShowRemoveModal(true)}
              className="bg-[#662CAA] text-white text-[14px] rounded-md h-[30px] w-[123px]"
            >
              Remove User
            </button>
          </div>
        </div>
      </div>

      {/* Line + Table Section */}
      <div className="mx-4">
        <div className="w-full bg-[#662CAA4D] h-[1px] mb-3"></div>
        <TeamsPageTables userId={selectedMember.user_id} />
      </div>

      {/* Remove User Modal */}
      {showRemoveModal && (
        <RemoveUserModal
          onClose={() => setShowRemoveModal(false)}
          ownerId={ownerId}
          memberId={memberId}
          teamId={teamId}
          listId={listId}
          onUserRemoved={NaviagteBacktoTeams}
        />
      )}
    </div>
  );
};

export default OpenTeamDetail;
