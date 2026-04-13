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
import PropertyForm from "@/components/admin/PropertyForm";
import { useRouter } from "next/navigation";
import { Property } from "@/types/property";

export default function AddPropertyPage() {
  const router = useRouter();

  const handleSubmit = (data: Partial<Property>) => {
    console.log("Submitting property:", data);
    // In a real app, we would call an API here
    router.push("/admin");
  };

  const handleCancel = () => {
    router.push("/admin");
  };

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
              <BreadcrumbPage>Add New</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#19322F]">Add New Property</h1>
        <p className="text-[#5C706D] mt-2">
          Create a new high-end property listing for the portfolio.
        </p>
      </div>

      <main className="max-w-4xl" role="main">
        <PropertyForm onSubmit={handleSubmit} onCancel={handleCancel} />
      </main>
    </div>
  );
}
