
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {/* 1. Corrected misspelling: 'relative' */}
        <section className="relative h-[80vh] max-h-[800px]">

          {/* 2. Background Image (needs 'fill' and its own Z-index if the container is relative) */}
          <Image  src={"/piz2.jpg"}
            alt="Delicious Pizza"
            // Use 'fill' to make the image size itself to the parent <section>
            fill
            // Set 'object-cover' to ensure it covers the area without distortion
            className="object-cover"
            // Set a low z-index for the background image
            style={{ zIndex: 0 }} 
          />
          
          {/* 3. The Overlay (needs to be sibling to the Image and positioned absolutely) */}
          <div className="absolute inset-0 bg-black/50 z-10">
            {/* The overlay is now correctly positioned over the image */}
          </div>

          {/* Optional: Add content on top of the overlay */}
          <div className="absolute inset-0 flex flex-col justify-center items-center z-20 text-white">
             <h1>Best Pizza in Town</h1>
             <Button variant="secondary">Order Now</Button>
          </div>

        </section>

{/* //Featured section  */}

<section className="py-16 px-4 md:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            
            {/* Title & Description */}
            <div className="text-center mb-12">
              <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                🍕 Our Best Features
              </h2>
              <p className="mt-4 text-xl text-gray-600">
                Taste the tradition, enjoy the freshness, and explore our unique specialties.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Feature Card 1: Fresh Ingredients */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden transition duration-300 hover:shadow-xl">
                <div className="relative h-48 w-full">
                  {/* Note: Use your own image source path, e.g., /fresh-ingredients.jpg */}
                  <Image 
                    src={"/ingred.jpg"} 
                    alt="Fresh Ingredients" 
                    fill 
                    className="object-cover" 
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">🔥 Freshness Guaranteed</h3>
                  <p className="text-gray-600">
                    We use 100% locally sourced, organic ingredients for a taste that truly stands out.
                  </p>
                  <Button className="mt-4 w-full" variant="outline">Learn More</Button>
                </div>
              </div>

              {/* Feature Card 2: Speedy Delivery */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden transition duration-300 hover:shadow-xl">
                <div className="relative h-48 w-full">
                  <Image 
                    src={"/delivery.jpg"} 
                    alt="Speedy Delivery" 
                    fill 
                    className="object-cover" 
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">🚀 Express Delivery</h3>
                  <p className="text-gray-600">
                    Get your piping hot pizza delivered to your door in 30 minutes or less, guaranteed.
                  </p>
                  <Button className="mt-4 w-full" variant="default">Track Order</Button>
                </div>
              </div>

              {/* Feature Card 3: Secret Recipe */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden transition duration-300 hover:shadow-xl">
                <div className="relative h-48 w-full">
                  <Image 
                    src={"/recipe.jpg"} 
                    alt="Secret Family Recipe" 
                    fill 
                    className="object-cover" 
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">👵 Secret Family Sauce</h3>
                  <p className="text-gray-600">
                    Our famous tomato sauce is made using a 50-year-old family recipe, rich in flavor.
                  </p>
                  <Button className="mt-4 w-full" variant="ghost">Discover Sauce</Button>
                </div>
              </div>

            </div>
          </div>
        </section>



      </main>
    </div>
  );
}