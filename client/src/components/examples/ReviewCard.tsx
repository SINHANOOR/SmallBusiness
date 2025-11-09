import ReviewCard from '../ReviewCard';

export default function ReviewCardExample() {
  return (
    <div className="space-y-4 max-w-2xl">
      <ReviewCard
        userName="Sarah Johnson"
        rating={5}
        comment="Absolutely love this leather belt! The quality is outstanding and it fits my watch perfectly. The craftsmanship is evident in every detail."
        createdAt="2024-12-15"
      />
      <ReviewCard
        userName="Michael Chen"
        rating={4}
        comment="Great product overall. The leather feels premium and the stitching is very well done. Shipping was fast too."
        createdAt="2024-12-10"
      />
    </div>
  );
}
