import React from 'react'

interface UserDirectoryGridProps {
  children?: React.ReactNode
}

/**
 * UserDirectoryGrid component acts as a responsive container for the user directory rows.
 * It provides a clean, bordered container with shared styles.
 * 
 * @param props - The component props.
 * @returns The rendered grid container.
 */
export function UserDirectoryGrid({ children }: UserDirectoryGridProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-100 overflow-hidden shadow-sm">
      <div className="flex flex-col">
        {children}
        {!children && (
          <div className="py-12 text-center text-gray-400">
            No users found.
          </div>
        )}
      </div>
    </div>
  )
}
