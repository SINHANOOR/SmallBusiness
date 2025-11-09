import ReviewForm from '../ReviewForm';

export default function ReviewFormExample() {
  return (
    <div className="max-w-2xl">
      <ReviewForm onSubmit={(data) => console.log('Review submitted:', data)} />
    </div>
  );
}
