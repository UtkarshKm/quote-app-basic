

interface Prop {
    author: string;
    content: string;
}

const Card = ({ author, content }: Prop) => {
    return (
        <article className="quote-card">
            <p className="quote-mark">“</p>
            <p className="quote-content">{content}</p>
            <p className="quote-author">{author}</p>
        </article>
    )
}

export default Card
