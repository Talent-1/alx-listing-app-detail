// components/property/ReviewSection.tsx
import { ReviewProps } from "@/interfaces/index";

// Helper component for a single review card
const ReviewCard: React.FC<{ review: ReviewProps }> = ({ review }) => (
  <div className="border-b border-gray-200 pb-6 mb-6">
    <div className="flex items-center mb-3">
      {/* Note: Replace with Next.js Image for production */}
      <img
        src={review.avatar}
        alt={review.name}
        className="w-10 h-10 rounded-full object-cover mr-4"
      />
      <div>
        <p className="font-semibold text-gray-800">{review.name}</p>
        <p className="text-sm text-yellow-500">
          {review.rating} ⭐
        </p>
      </div>
    </div>
    <p className="text-gray-700 leading-relaxed">{review.comment}</p>
    <p className="text-xs text-gray-500 mt-2">Reviewed on {new Date(review.date).toLocaleDateString()}</p>
  </div>
);

const ReviewSection: React.FC<{ reviews: ReviewProps[] }> = ({ reviews }) => {
  return (
    <div className="mt-10 pt-4">
      <h3 className="text-3xl font-bold mb-6 text-gray-900">
        Reviews ({reviews.length})
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;