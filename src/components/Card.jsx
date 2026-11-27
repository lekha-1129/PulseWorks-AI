function Card(props){
    console.log(props)
    return(
        <>
        <div className="box">
            <h1>{props.name}</h1>
           <img className="img" src={props.image} alt="" />
           <h3>{props.cost}</h3>
        </div>
        </>

    )
}
export default Card;