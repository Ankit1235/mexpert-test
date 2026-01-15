import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CardsDataHook from "../../hooks/cardsData";
import './storyPage.css'; // optional: for custom styling

const StoryPage = () => {
    const { SignleCardData } = CardsDataHook();
    const [cardData, setCardData] = useState(null);
    const [loading, setLoading] = useState(true);

    const [searchParams] = useSearchParams();
    const cardId = searchParams.get("id"); // get the _id from URL

    useEffect(() => {
        if (!cardId) return;

        const fetchCardData = async () => {
            try {
                const data = await SignleCardData(cardId);
                setCardData(data);
            } catch (err) {
                console.error("Error fetching card data:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchCardData();
    }, [cardId]);

    if (loading) return <h2>Loading story...</h2>;
    if (!cardData) return <h2>Story not found</h2>;

    const statusColor = {
        "Published": "blue",
        "In Progress": "yellow",
        "Completed": "green",
        "pending": "gray"
    }

    return (
        <div className="StoryCardContainer">
            <div className="StoryCard">
                {/* Image */}
                {cardData.Image?.[0] && (
                    <div className="StoryCardImageContainer">
                        <img
                            src={`https://ik.imagekit.io/dev24/${cardData.Image[0]}`}
                            alt={cardData.Storyadvenure?.Storytitle || "Story Image"}
                            className="StoryCardImage"
                        />
                    </div>
                )}

                {/* Title */}
                <h2 className="StoryCardTitle">
                    {cardData.Storyadvenure?.Storytitle || "Untitled Story"}
                </h2>

                {/* Status */}
                <p className="StoryCardStatus" style={{ color: statusColor[cardData.Status || 'pending'] }}>
                    {cardData.Status || "pending"}
                </p>

                {/* Story Content */}
                <div className="StoryCardContent">
                    {cardData.Storyadvenure?.content?.map((story) => (
                        <div key={story._id}>
                            {story.Paragraph.map((para, i) => (
                                <p key={i}>{para}</p>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default StoryPage;
