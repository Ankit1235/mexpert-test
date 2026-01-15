import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom"; // <-- for query params
import CardsDataHook from "../../hooks/cardsData";

const StoryPage = () => {
    const { SignleCardData } = CardsDataHook();
    const [cardData, setCardData] = useState(null);
    const [loading, setLoading] = useState(true);

    const [searchParams] = useSearchParams();
    const cardId = searchParams.get("id"); // <-- get the _id from URL

    useEffect(() => {
        if (!cardId) return; // safety check

        const fetchCardData = async () => {
            try {
                const data = await SignleCardData(cardId); // <-- pass _id to fetch single card
                setCardData(data);
            } catch (err) {
                console.error("Error fetching card data:", err);
            } finally {
                setLoading(false);
            }
        }

        fetchCardData();
    }, []);

    if (loading) return <h2>Loading story...</h2>;
    if (!cardData) return <h2>Story not found</h2>;

    return (
        <div>
            <h1>{cardData.Storyadvenure?.Storytitle || "Untitled Story"}</h1>
            {cardData.Storyadvenure?.content?.map((story) => (
                <div key={story._id}>
                    {story.Paragraph.map((para, i) => (
                        <p key={i}>{para}</p>
                    ))}
                </div>
            ))}
        </div>
    );
}

export default StoryPage;
