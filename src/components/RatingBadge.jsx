// This is our "signature" UI element: a small gold seal badge
// that shows the hotel rating, styled like a wax stamp.
function RatingBadge(props) {
  return (
    <div className="rating-seal w-12 h-12 rounded-full flex flex-col items-center justify-center text-ink font-serif shadow-lg">
      <span className="text-sm font-bold leading-none">{props.rating}</span>
      <span className="text-[9px] leading-none mt-0.5">★</span>
    </div>
  );
}

export default RatingBadge;
