import { User } from '@/types/user'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { 
  Shield, 
  Briefcase, 
  User as UserIcon, 
  Eye, 
  Ban, 
  ChevronDown,
  Circle
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface UserRowProps {
  user: User
}

/**
 * UserRow component displays a single user's information in a responsive row/card layout.
 * It includes user details (avatar, name, email, ID), role and status, 
 * performance metrics, and administrative actions.
 * 
 * @param props - The component props.
 * @returns The rendered user row.
 */
export function UserRow({ user }: UserRowProps) {
  const getRoleIcon = (role: string) => {
    switch (role.toLowerCase()) {
      case 'administrator':
        return <Shield className="w-4 h-4 mr-2 text-mosque" />
      case 'broker':
        return <Briefcase className="w-4 h-4 mr-2 text-nordic" />
      case 'agent':
        return <UserIcon className="w-4 h-4 mr-2 text-nordic" />
      case 'viewer':
        return <Eye className="w-4 h-4 mr-2 text-nordic" />
      default:
        return <UserIcon className="w-4 h-4 mr-2 text-nordic" />
    }
  }

  const formatCurrency = (value?: number) => {
    if (value === undefined || value === 0) return '-'
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`
    }
    return `$${value.toLocaleString()}`
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-green-500'
      case 'pending':
        return 'bg-yellow-500'
      case 'suspended':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getStatusIconColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'text-green-500'
      case 'pending':
        return 'text-yellow-500'
      case 'suspended':
        return 'text-red-500'
      default:
        return 'text-gray-500'
    }
  }

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between p-6 md:p-4 bg-white border-b border-gray-100 hover:bg-clear-day/30 transition-colors gap-4 md:gap-0">
      {/* User Details */}
      <div className="flex items-center flex-1 min-w-0">
        <div className="relative shrink-0">
          <Avatar className="h-12 w-12 md:h-10 md:w-10">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span 
            data-testid="status-indicator"
            className={cn(
              "absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white",
              getStatusColor(user.status)
            )}
          />
        </div>
        <div className="ml-4 flex flex-col min-w-0">
          <div className="flex items-center flex-wrap gap-2">
            <span className="font-medium text-nordic truncate">{user.name}</span>
            <Badge variant="secondary" className="bg-gray-100 text-gray-500 font-normal border-none">
              {user.id}
            </Badge>
          </div>
          <span className="text-sm text-gray-500 truncate">{user.email}</span>
        </div>
      </div>

      {/* Role & Status */}
      <div className="flex flex-row md:flex-col items-center md:items-start justify-between md:justify-center w-full md:w-48 py-2 md:py-0 border-t border-b md:border-none border-gray-50 md:border-transparent">
        <div className="flex items-center md:mb-1">
          {getRoleIcon(user.role)}
          <span className="text-sm font-medium text-nordic">{user.role}</span>
        </div>
        <div className="flex items-center md:ml-6">
          <Circle className={cn("w-2 h-2 mr-2 fill-current", getStatusIconColor(user.status))} />
          <span className="text-xs text-gray-500">{user.status}</span>
        </div>
      </div>

      {/* Performance */}
      <div className="flex items-center justify-between md:justify-start w-full md:w-48 space-x-0 md:space-x-8">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1 md:mb-0">Properties</span>
          <span className="text-sm font-medium text-nordic">{user.properties}</span>
        </div>
        <div className="flex flex-col items-end md:items-start">
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider mb-1 md:mb-0">Sales (YTD)</span>
          <span className="text-sm font-medium text-nordic">{formatCurrency(user.salesYTD)}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end w-full md:w-32 mt-2 md:mt-0">
        <DropdownMenu>
          <DropdownMenuTrigger 
            render={
              <Button
                variant="outline"
                size="sm"
                className="w-full md:w-auto h-9 md:h-8 border-gray-200 text-gray-600 hover:text-mosque hover:border-mosque transition-all"
              >
                Change Role
                <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="w-56 md:w-48">            <DropdownMenuItem>
              <Shield className="mr-2 h-4 w-4" />
              <span>Administrator</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Briefcase className="mr-2 h-4 w-4" />
              <span>Broker</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <UserIcon className="mr-2 h-4 w-4" />
              <span>Agent</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" />
              <span>Viewer</span>
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive">
              <Ban className="mr-2 h-4 w-4" />
              <span>Suspend User</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
