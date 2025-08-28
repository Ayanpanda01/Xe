import React, { useState } from 'react';
import { useSelector } from 'react-redux';
const SideBAr = () => {
  const [expanded, setExpanded] = useState(true); // Default to expanded on desktop
  const history = useSelector((state) => state.login.history);
  return (
    // Sidebar is hidden on mobile (screens < 768px) and displayed as a flex column on medium screens and up.
    // A button in your main layout would be needed to toggle its visibility on mobile.
    <div className={`h-screen bg-gradient-to-b from-white/5 to-white/10 flex-col justify-between hidden md:flex transition-all duration-300 ${expanded ? 'w-64 p-5' : 'w-20 p-3 items-center'}`}>
      <div className={`upper flex flex-col gap-6 ${expanded ? 'items-start' : 'items-center'}`}>
        <i className="ri-code-box-fill text-3xl font-semibold text-white cursor-pointer" onClick={() => setExpanded(!expanded)}></i>
        <div className="text-sm font-medium text-white flex items-center rounded-[100px] bg-gray-700 px-3 py-2 justify-center cursor-pointer hover:bg-gray-800 transition-colors duration-200">
          <i className="ri-add-fill text-2xl"></i>
          {expanded && <p className='ml-2'>New Chat</p>}
        </div>
        {expanded && (
          <div className="recent w-full">
            <h2 className='text-white font-semibold text-lg my-4'>Recent Chats</h2>
            <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto">
              {Array.isArray(history) && history.length === 0 && (
  <p className='text-white/70 text-sm'>No recent chats</p>
)}

{Array.isArray(history) &&
  history.map((chat, index) => (
    <div
      key={index}
      className='chat bg-gray-700/50 text-white p-3 rounded-lg mb-3 cursor-pointer hover:bg-gray-700/80 transition-colors duration-200 truncate'
    >
      <p className='text-sm'>{chat.prompt}</p>
    </div>
  ))}
            </div>
          </div>
        )}
      </div>
      <div className="lower flex flex-col gap-4">
        <div className={`flex items-center gap-3 cursor-pointer text-white/70 hover:text-white transition-colors duration-200 ${!expanded && 'justify-center'}`}>
          <i className="ri-question-fill text-2xl font-semibold"></i>
          {expanded && <p>Help</p>}
        </div>
        <div className={`flex items-center gap-3 cursor-pointer text-white/70 hover:text-white transition-colors duration-200 ${!expanded && 'justify-center'}`}>
          <i className="ri-timer-2-fill text-2xl font-semibold"></i>
          {expanded && <p>Activity</p>}
        </div>
        <div className={`flex items-center gap-3 cursor-pointer text-white/70 hover:text-white transition-colors duration-200 ${!expanded && 'justify-center'}`}>
          <i className="ri-settings-2-fill text-2xl font-semibold"></i>
          {expanded && <p>Settings</p>}
        </div>
      </div>
    </div>
  )
}

export default SideBAr