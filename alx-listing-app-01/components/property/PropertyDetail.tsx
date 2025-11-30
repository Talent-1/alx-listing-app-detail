// components/property/PropertyDetail.tsx
import { PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";

// Simple Tabs component (You may need to enhance this)
const DescriptionTabs: React.FC<{ description: string, host: PropertyProps['host'] }> = ({ description, host }) => {
    const [activeTab, setActiveTab] = useState('description'); // Assume you import useState

    return (
        <div className="mt-8">
            <div className="flex border-b border-gray-200 mb-6">
                <button 
                    onClick={() => setActiveTab('description')} 
                    className={`pb-2 px-4 text-lg font-semibold transition duration-200 ${activeTab === 'description' ? 'border-b-2 border-gray-900 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    What we offer
                </button>
                <button 
                    onClick={() => setActiveTab('host')} 
                    className={`pb-2 px-4 text-lg font-semibold transition duration-200 ${activeTab === 'host' ? 'border-b-2 border-gray-900 text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    About Host
                </button>
            </div>
            {/* Tab Content */}
            {activeTab === 'description' && <p className="text-gray-700 leading-relaxed">{description}</p>}
            {activeTab === 'host' && (
                <div className="flex items-center space-x-4">
                    <img src={host.avatar} alt={host.name} className="w-16 h-16 rounded-full object-cover" />
                    <div>
                        <p className="text-xl font-semibold">{host.name}</p>
                        <p className="text-gray-600">{host.about}</p>
                    </div>
                </div>
            )}
        </div>
    );
};


const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Property Header */}
      <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900">
        {property.name}
      </h1>
      <div className="flex items-center space-x-4 mt-2 mb-6 text-lg">
        <span className="text-yellow-500 font-bold">⭐ {property.rating}</span>
        <span className="text-gray-500">|</span>
        <span className="text-gray-600 underline">
          {property.address.city}, {property.address.country}
        </span>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 md:gap-2 h-[450px] overflow-hidden rounded-xl shadow-lg">
        {/* Main Image (Col span 2) */}
        <img
          src={property.image}
          alt={property.name}
          className="col-span-2 row-span-2 w-full h-full object-cover"
        />
        {/* Supporting Images (Next 4 are small tiles) */}
        {property.images.slice(0, 4).map((imgUrl, index) => (
          <img
            key={index}
            src={imgUrl}
            alt={`${property.name} view ${index + 1}`}
            className="w-full h-full object-cover"
          />
        ))}
      </div>

      {/* Main Content (Left: Details, Right: Booking) */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-x-16">
        <div className="lg:col-span-2">
          {/* Tabs Section (Description/Host) */}
          <DescriptionTabs description={property.description} host={property.host} />

          {/* Amenities */}
          <div className="mt-10 pt-4 border-t border-gray-200">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">
              What this place offers
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-4">
              {property.category.map((amenity, index) => (
                <li key={index} className="flex items-center text-gray-700">
                  {/* You would use an icon library here (e.g., react-icons) */}
                  <span className="mr-3 text-xl">✨</span>
                  {amenity}
                </li>
              ))}
            </ul>
          </div>

          {/* Review Section */}
          <ReviewSection reviews={property.reviews} />
        </div>

        {/* Booking Section (Right Column) */}
        <div className="lg:col-span-1 mt-10 lg:mt-0">
          <BookingSection price={property.price} />
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;