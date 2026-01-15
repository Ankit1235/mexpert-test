const CardsDataHook = () => {

    const CardsDataDetails = async() => {

    const response = await fetch('https://mxpertztestapi.onrender.com/api/sciencefiction', {
        method: 'GET',
    });

    const result = await response.json();
    console.log("response from api ---> ", result[0]);
    return result;

}


const SignleCardData = async(id) => {

    const response = await fetch(`https://mxpertztestapi.onrender.com/api/sciencefiction/${id}`, {
        method: 'GET',
    });

    const result = await response.json();
    console.log("response from api ---> ", result[0]);
    return result;

}

return { CardsDataDetails, SignleCardData };
}

export default CardsDataHook;