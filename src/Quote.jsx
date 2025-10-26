import { useState } from "react"
import "./Quote.css"

function Quote() {

    const quotes = [
        {
            quote: "Make hay while the sun shines",
            author: "James Hardy"
        },
        {
            quote: "Count Your eggs before they hatch",
            author: "Thomas Holland"
        },
        {
            quote: "You can't eat your cake and have it",
            author: "John Thomas"
        },
        {
            quote: "Yesterday is past, tomorrow is future but today is a gift, thats why its called a present",
            author: "Master Ugwe"
        },
        {
            quote: "If its going to happen its goin to happen",
            author: "Tom Slacker"
        },
        {
            quote: "The Child who doesnt let his mother sleep will not rest as well",
            author: "Yoruba elder"
        }
    ]

    const [quote, setQuote] = useState("Make Hay while the sun shines")

    const [author, setAuthor] = useState("James Hardy")

    function handleQuoteChange() {
        const randomNum = Math.floor(Math.random() * quotes.length)
        setQuote(q => q = quotes[randomNum].quote)
        setAuthor(a => a = quotes[randomNum].author)
    }

    return(
        <div className="quote-generator">
            <h1>Quote Generator</h1>
            <div className="quote-div">
                <h2 className="quote">{quote}</h2>
                <p className="author">By: {author}</p>
                <button onClick={handleQuoteChange} className="generate">Generate</button>
            </div>
        </div>
    )
}

export default Quote