"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import PropertyForm from "@/components/admin/PropertyForm";
import { mockProperties } from "@/lib/mock-data";
import { Property } from "@/types/property";

export default function EditPropertyPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  // Find property from mock data
  const property = mockProperties.find((p) => p.id === id);

  const handleSubmit = (data: Partial<Property>) => {
    console.log("Updating property:", id, data);
    router.push("/admin");
  };

  const handleCancel = () => {
    router.push("/admin");
  };

  if (!property) {
    return <div className="container mx-auto py-10 px-4">Property not found</div>;
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="mb-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/admin" />}>Admin</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/admin" />}>Properties</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Edit</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#19322F]">Edit Property</h1>
        <p className="text-[#5C706D] mt-2">
          Update the details of property: {property.title}
        </p>
      </div>

      <main className="max-w-4xl" role="main">
        <PropertyForm
          initialData={property}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </main>
    </div>
  );
}
