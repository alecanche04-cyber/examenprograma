import React from 'react'

/**
 * UserDirectoryHeader component displays the column labels for the user directory.
 * It is hidden on mobile viewports and only visible on medium and larger screens.
 * 
 * @returns The rendered header row.
 */
export function UserDirectoryHeader() {
  return (
    <div 
      role="row"
      className="hidden md:flex items-center justify-between px-4 py-3 bg-gray-50/50 border-y border-gray-100"
    >
      <div className="flex-1 min-w-0">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          User Details
        </span>
      </div>
      
      <div className="w-48">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          Role & Status
        </span>
      </div>
      
      <div className="w-48">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          Performance
        </span>
      </div>
      
      <div className="w-32 text-right">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          Actions
        </span>
      </div>
    </div>
  )
}
