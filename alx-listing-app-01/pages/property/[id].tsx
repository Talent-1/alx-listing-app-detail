// pages/property/[id].tsx
import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";

export default function PropertyPage() {
  const router = useRouter();
  // Ensure 'id' is treated as a string for the find operation
  const id = router.query.id as string;
  
  // Use property.name for routing matching your initial structure
  // In a real app, you would use property.id (a number)
  const property = PROPERTYLISTINGSAMPLE.find((item) => item.name.replace(/\s/g, '-') === id);

  // Show loading state while router is not ready (on initial load)
  if (router.isFallback || !id) {
    return <p>Loading...</p>;
  }
  
  // Handle case where property is not found
  if (!property) {
     
      return <p className="text-center p-10 text-2xl">Property "{id}" not found</p>; 
  }

  // Final render of the page content
  return (
    <div className="min-h-screen">
      <PropertyDetail property={property} />
    </div>
  );
}

/