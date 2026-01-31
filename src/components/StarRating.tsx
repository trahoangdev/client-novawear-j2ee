import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  showValue?: boolean;
  size?: "sm" | "md" | "lg";
}

const StarRating = ({ rating, showValue = true, size = "md" }: StarRatingProps) => {
  const sizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`${sizeClasses[size]} ${
              i < Math.floor(rating)
                ? "fill-star star-color"
                : i < rating
                ? "fill-star/50 star-color"
                : "fill-muted text-muted"
            }`}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-sm text-muted-foreground">{rating}/5</span>
      )}
    </div>
  );
};

export default StarRating;
