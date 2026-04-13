import React from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

interface UserDirectoryPaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

/**
 * UserDirectoryPagination component provides navigation for the user directory.
 * Includes "showing X of Y" info and Next/Previous controls.
 * 
 * @param props - The component props.
 * @returns The rendered pagination component.
 */
export function UserDirectoryPagination({ 
  currentPage, 
  totalPages, 
  onPageChange 
}: UserDirectoryPaginationProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-6 border-t border-gray-100">
      <p className="text-sm text-gray-500">
        Showing <span className="font-medium text-nordic">{currentPage}</span> of <span className="font-medium text-nordic">{totalPages}</span> results
      </p>
      
      <Pagination className="mx-0 w-auto">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious 
              href="#" 
              onClick={(e) => {
                e.preventDefault()
                if (currentPage > 1) onPageChange(currentPage - 1)
              }}
              className={currentPage <= 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
            />
          </PaginationItem>

          {/* Simple version: only show current page link */}
          <PaginationItem>
            <PaginationLink href="#" isActive>{currentPage}</PaginationLink>
          </PaginationItem>

          <PaginationItem>
            <PaginationNext 
              href="#" 
              onClick={(e) => {
                e.preventDefault()
                if (currentPage < totalPages) onPageChange(currentPage + 1)
              }}
              className={currentPage >= totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}
