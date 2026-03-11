import { Review } from "../../types/reviews";
import ReviewItem from "../review-item/review-item";

type ReviewsListProps = {
    reviews: Review[];
};

export default function ReviewsList({ reviews }: ReviewsListProps) {
    const sortedReviews = [...reviews].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <>
            <h2 className="reviews__title">
                Reviews &middot; <span className="reviews__amount">{reviews.length}</span>
            </h2>
            <ul className="reviews__list">
                {sortedReviews.map((review) => {
                    const reviewDate = new Date(review.date);
                    const formattedDate = reviewDate.toLocaleDateString("en-US", { month: "long", year: "numeric" });

                    return (
                        <ReviewItem
                            key={review.id}
                            avatarSrc={review.user?.avatarUrl ?? "/img/avatar.svg"}
                            userName={review.user?.name ?? "Anonymous"}
                            rating={review.rating}
                            text={review.comment}
                            date={formattedDate}
                            dateTime={review.date}
                        />
                    );
                })}
            </ul>
        </>
    );
}