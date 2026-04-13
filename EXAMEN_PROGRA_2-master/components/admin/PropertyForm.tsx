"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Property, PropertyType, ListingStatus } from "@/types/property";

const propertySchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  price: z.number().min(0, "Price must be a positive number"),
  location: z.string().min(2, "Location must be at least 2 characters"),
  address: z.string().min(2, "Address must be at least 2 characters"),
  type: z.enum(["House", "Villa", "Penthouse", "Residential", "Commercial", "Land", "Industrial"]),
  status: z.enum(["FOR SALE", "FOR RENT", "Exclusive", "New Arrival", "Featured"]),
  bedrooms: z.number().min(0),
  bathrooms: z.number().min(0),
  area: z.number().min(0),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

type PropertyFormValues = z.infer<typeof propertySchema>;

interface PropertyFormProps {
  initialData?: Partial<Property>;
  onSubmit: (data: Partial<Property>) => void;
  onCancel?: () => void;
}

export default function PropertyForm({ initialData, onSubmit, onCancel }: PropertyFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      title: initialData?.title || "",
      price: initialData?.price || 0,
      location: initialData?.location || "",
      address: initialData?.address || "",
      type: (initialData?.type as any) || "House",
      status: initialData?.status || "FOR SALE",
      bedrooms: initialData?.bedrooms || 0,
      bathrooms: initialData?.bathrooms || 0,
      area: initialData?.area || 0,
      description: initialData?.description || "",
    },
  });

  const typeValue = watch("type");
  const statusValue = watch("status");

  const onFormSubmit = (data: PropertyFormValues) => {
    onSubmit({
      ...data,
      images: initialData?.images || [],
      amenities: initialData?.amenities || [],
    });
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            {...register("title")}
            placeholder="Property Title"
            className={errors.title ? "border-red-500" : "border-gray-200"}
          />
          {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
        </div>
        <div className="space-y-1">
          <Label htmlFor="price">Price ($)</Label>
          <Input
            id="price"
            type="number"
            {...register("price", { valueAsNumber: true })}
            placeholder="1500000"
            className={errors.price ? "border-red-500" : "border-gray-200"}
          />
          {errors.price && <p className="text-xs text-red-500">{errors.price.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            {...register("location")}
            placeholder="City, State"
            className={errors.location ? "border-red-500" : "border-gray-200"}
          />
          {errors.location && <p className="text-xs text-red-500">{errors.location.message}</p>}
        </div>
        <div className="space-y-1">
          <Label htmlFor="address">Address</Label>
          <Input
            id="address"
            {...register("address")}
            placeholder="Full Address"
            className={errors.address ? "border-red-500" : "border-gray-200"}
          />
          {errors.address && <p className="text-xs text-red-500">{errors.address.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <Label htmlFor="type">Property Type</Label>
          <Select
            value={typeValue}
            onValueChange={(value) => setValue("type", value as PropertyType)}
          >
            <SelectTrigger id="type" className="border-gray-200">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="House">House</SelectItem>
              <SelectItem value="Villa">Villa</SelectItem>
              <SelectItem value="Penthouse">Penthouse</SelectItem>
              <SelectItem value="Residential">Residential</SelectItem>
              <SelectItem value="Commercial">Commercial</SelectItem>
              <SelectItem value="Land">Land</SelectItem>
              <SelectItem value="Industrial">Industrial</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label htmlFor="status">Listing Status</Label>
          <Select
            value={statusValue}
            onValueChange={(value) => setValue("status", value as ListingStatus)}
          >
            <SelectTrigger id="status" className="border-gray-200">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="FOR SALE">For Sale</SelectItem>
              <SelectItem value="FOR RENT">For Rent</SelectItem>
              <SelectItem value="Exclusive">Exclusive</SelectItem>
              <SelectItem value="New Arrival">New Arrival</SelectItem>
              <SelectItem value="Featured">Featured</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-1">
          <Label htmlFor="bedrooms">Bedrooms</Label>
          <Input
            id="bedrooms"
            type="number"
            {...register("bedrooms", { valueAsNumber: true })}
            className="border-gray-200"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="bathrooms">Bathrooms</Label>
          <Input
            id="bathrooms"
            type="number"
            step="0.5"
            {...register("bathrooms", { valueAsNumber: true })}
            className="border-gray-200"
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="area">Area (sqft)</Label>
          <Input
            id="area"
            type="number"
            {...register("area", { valueAsNumber: true })}
            className="border-gray-200"
          />
        </div>
      </div>

      <div className="space-y-1">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          {...register("description")}
          placeholder="Property description..."
          rows={3}
          className={errors.description ? "border-red-500" : "border-gray-200"}
        />
        {errors.description && <p className="text-xs text-red-500">{errors.description.message}</p>}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" className="bg-[#006655] hover:bg-[#005244] text-white">
          Save Property
        </Button>
      </div>
    </form>
  );
}
