export default function Flyer(props) {
    return (
        <article className="flyer_tab">
            <img
                src={props.img}   
            />
            <h3>{props.name}</h3>
            <div className="info-group">
                <p>{props.price}</p>
            </div>
        </article>
    )
}