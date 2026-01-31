import { Star } from "lucide-react";

interface RatingBreakdownProps {
  rating: number;
  reviewCount: number;
  breakdown?: { stars: number; count: number }[];
}

const RatingBreakdown = ({ rating, reviewCount, breakdown }: RatingBreakdownProps) => {
  const defaultBreakdown = breakdown || [
    { stars: 5, count: 30 },
    { stars: 4, count: 12 },
    { stars: 3, count: 5 },
    { stars: 2, count: 2 },
    { stars: 1, count: 1 },
  ];

  const totalReviews = defaultBreakdown.reduce((acc, item) => acc + item.count, 0);

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* Big Rating Number */}
      <div className="text-center">
        <div className="flex items-baseline gap-1">
          <span className="text-6xl md:text-7xl font-bold">{rating}</span>
          <span className="text-2xl text-muted-foreground">/5</span>
        </div>
        <p className="text-sm text-muted-foreground mt-2">({reviewCount} New Reviews)</p>
      </div>

      {/* Breakdown Bars */}
      <div className="flex-1 space-y-2 w-full max-w-xs">
        {defaultBreakdown.map((item) => (
          <div key={item.stars} className="flex items-center gap-2">
            <div className="flex items-center gap-1 w-12">
              <Star className="w-3 h-3 fill-star star-color" />
              <span className="text-sm">{item.stars}</span>
            </div>
            <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-star rounded-full transition-all duration-500"
                style={{ width: `${(item.count / totalReviews) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RatingBreakdown;
