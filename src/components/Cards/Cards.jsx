import { useEffect, useState } from "react";
import CardsDataHook from "../../hooks/cardsData";
import './cards.css'
import { NavLink, useNavigate } from "react-router-dom";

const Cards = () => {
    const navigate = useNavigate();
    const { CardsDataDetails } = CardsDataHook();
    const [allCards, setAllCards] = useState([]);
    const [visibleCards, setVisibleCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cardsToShow, setCardsToShow] = useState(10); // 10 cards at a time

    const statusColor = {
        "Published": "blue",
        "In Progress": "yellow",
        "Completed": "green"
    }

    // Fetch all cards
    useEffect(() => {
        const fetchCards = async () => {
            try {
                const data = await CardsDataDetails();
                setAllCards(data);
                setVisibleCards(data.slice(0, cardsToShow)); // show first 10
            } catch (err) {
                console.error("Error fetching cards:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCards();
    }, []);

    // Load more cards
    const handleLoadMore = () => {
        const nextCards = allCards.slice(visibleCards.length, visibleCards.length + 10);
        setVisibleCards([...visibleCards, ...nextCards]);
    };

    if (loading) return <h2>Loading cards...</h2>;


    const handleRedirect = (id) => {
        navigate(`/pages/story?id=${id}`); // <-- redirect to story page with query param
    }

    return (
        <div className="CardsContainer">
            {visibleCards.map((card) => (
                <div
                    key={card._id}
                    style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "16px" }}
                    className="Card"
                    onClick={() => handleRedirect(card._id)}
                >


                    <div className="CardImageContainer ">
                        <img
                            src={`https://ik.imagekit.io/dev24/${card.Image[0]}`}
                            alt={card.Title}
                            loading="lazy" // ✅ lazy load images
                            className="CardImages"
                        />

                    </div>
                    <h3 style={{ color: 'white', textAlign: 'center' }}>{card.Storyadvenure?.Storytitle ? card.Storyadvenure?.Storytitle : 'Some advanchar story'}</h3>
                    <h3 className="CardStatus" style={{ color: statusColor[card.Status] }}>{card.Status ? card.Status : 'pending'}</h3>


                    {/* Images */}

                    {/* Story */}

                    {/* {card.Storyadvenure?.content?.map((story) => (
                        <div key={story._id}>
                            {story.Paragraph.map((para, i) => (
                                <p key={i}>{para}</p>
                            ))}
                        </div>
                    ))} */}

                </div>
            ))}

            {/* Load More button */}
            {/* {visibleCards.length < allCards.length && (
        <button
          onClick={handleLoadMore}
          style={{
            padding: "10px 20px",
            margin: "20px auto",
            display: "block",
            cursor: "pointer",
          }}
        >
          Load More
        </button>
      )} */}


        </div>
    );
};

export default Cards;
