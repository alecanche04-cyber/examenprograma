import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Property } from "@/types/property";
import { Edit2, Trash2, Bed, Bath, Maximize } from "lucide-react";
import Image from "next/image";

interface PropertyManagementTableProps {
  properties: Property[];
  onEdit?: (property: Property) => void;
  onDelete?: (id: string) => void;
}

export default function PropertyManagementTable({ properties, onEdit, onDelete }: PropertyManagementTableProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
      case "exclusive":
        return "bg-[#EEF6F6] text-[#006655] border-[#006655]/20";
      case "pending":
      case "new arrival":
        return "bg-[#FFF4ED] text-[#F37335] border-[#F37335]/20";
      case "sold":
      case "for sale":
        return "bg-[#F3F4F6] text-[#6B7280] border-[#D1D5DB]";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden overflow-x-auto">
      <div className="min-w-[800px]">
        <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow>
            <TableHead className="text-[10px] font-bold tracking-wider text-[#5C706D] uppercase py-4 pl-6">
              PROPERTY DETAILS
            </TableHead>
            <TableHead className="text-[10px] font-bold tracking-wider text-[#5C706D] uppercase py-4">
              PRICE
            </TableHead>
            <TableHead className="text-[10px] font-bold tracking-wider text-[#5C706D] uppercase py-4">
              STATUS
            </TableHead>
            <TableHead className="text-[10px] font-bold tracking-wider text-[#5C706D] uppercase py-4 text-right pr-6">
              ACTIONS
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {properties && properties.length > 0 ? (
            properties.map((property) => (
              <TableRow key={property.id} className="hover:bg-gray-50/50 transition-colors">
                <TableCell className="py-4 pl-6">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-24 rounded-md bg-gray-100 overflow-hidden flex-shrink-0 relative">
                      {property.images && property.images.length > 0 && (
                        <Image
                          src={property.images[0]}
                          alt={property.title}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-bold text-[#19322F] text-base leading-tight">
                        {property.title}
                      </h3>
                      <p className="text-sm text-[#5C706D] leading-tight">
                        {property.location}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="flex items-center gap-1 text-[11px] text-[#5C706D]">
                          <Bed className="h-3 w-3" /> {property.bedrooms} Beds
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-[#5C706D]">
                          <Bath className="h-3 w-3" /> {property.bathrooms} Baths
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-[#5C706D]">
                          <Maximize className="h-3 w-3" /> {property.area.toLocaleString()} sqft
                        </span>
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-[#19322F]">${property.price.toLocaleString()}</span>
                    <span className="text-xs text-[#5C706D]">Monthly: $4,500</span>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <Badge 
                    variant="outline" 
                    className={`${getStatusColor(property.status)} px-2 py-0.5 rounded-full font-medium text-xs border flex items-center gap-1 w-fit`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current" />
                    {property.status}
                  </Badge>
                </TableCell>
                <TableCell className="py-4 text-right pr-6">
                  <div className="flex items-center justify-end gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-[#5C706D] hover:text-[#006655]"
                      onClick={() => onEdit?.(property)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-8 w-8 text-[#5C706D] hover:text-red-600"
                      onClick={() => onDelete?.(property.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="text-center py-8 text-[#5C706D]">
                No properties found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      </div>
    </div>
  );
}
