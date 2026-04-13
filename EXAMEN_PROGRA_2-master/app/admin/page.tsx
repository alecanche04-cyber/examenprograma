"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Filter } from "lucide-react";
import StatsOverview from "@/components/admin/StatsOverview";
import PropertyManagementTable from "@/components/admin/PropertyManagementTable";
import PropertyForm from "@/components/admin/PropertyForm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { mockProperties } from "@/lib/mock-data";
import { Property } from "@/types/property";

export default function AdminDashboardPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);

  const handleAddProperty = (data: Partial<Property>) => {
    console.log("Adding property:", data);
    setIsModalOpen(false);
  };

  const handleEditProperty = (data: Partial<Property>) => {
    console.log("Updating property:", data);
    setIsModalOpen(false);
    setEditingProperty(null);
  };

  const openEditModal = (property: Property) => {
    setEditingProperty(property);
    setIsModalOpen(true);
  };

  const handleDeleteProperty = (id: string) => {
    if (confirm("Are you sure you want to delete this property?")) {
      console.log("Deleting property:", id);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-[#19322F]">My Properties</h1>
          <p className="text-[#5C706D]">Manage your portfolio and track performance.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="flex items-center gap-2 text-[#19322F] border-gray-200">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          
          <Dialog open={isModalOpen} onOpenChange={(open) => {
            setIsModalOpen(open);
            if (!open) setEditingProperty(null);
          }}>
            <DialogTrigger 
              render={
                <Button className="bg-[#006655] hover:bg-[#005244] text-white flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  Add New Property
                </Button>
              }
            />
            <DialogContent className="sm:max-w-[600px] border-none shadow-lg">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-[#19322F]">
                  {editingProperty ? "Edit Property" : "Add New Property"}
                </DialogTitle>
                <DialogDescription className="text-[#5C706D]">
                  {editingProperty 
                    ? "Update the details of the property listing." 
                    : "Enter the details of the new property listing."}
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <PropertyForm 
                  initialData={editingProperty || undefined}
                  onSubmit={editingProperty ? handleEditProperty : handleAddProperty} 
                  onCancel={() => {
                    setIsModalOpen(false);
                    setEditingProperty(null);
                  }} 
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsOverview />

      {/* Properties Table */}
      <PropertyManagementTable 
        properties={mockProperties} 
        onEdit={openEditModal}
        onDelete={handleDeleteProperty}
      />

      {/* Pagination Controls */}
      <div className="flex items-center justify-between border-t pt-6">
        <p className="text-sm text-[#5C706D]">
          Showing <span className="font-medium text-[#19322F]">1</span> to <span className="font-medium text-[#19322F]">5</span> of <span className="font-medium text-[#19322F]">24</span> results
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="text-[#19322F] border-gray-200">
            Previous
          </Button>
          <Button variant="outline" className="text-[#19322F] border-gray-200">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
