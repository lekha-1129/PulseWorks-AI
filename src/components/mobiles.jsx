import Card from "./Card";

function Mobiles(){
    return(
        <>
        <h1 className="h1">Mobiles</h1>
        <div className="cosmetics">
            <Card name="Iphone" image="https://images.pexels.com/photos/17984647/pexels-photo-17984647.jpeg" cost="Rs.1,19,000/-"/>
            <Card name="Samsung" image="https://images.pexels.com/photos/9956763/pexels-photo-9956763.jpeg" cost="Rs.1,24,000/-"/>
            <Card name="Vivo" image="https://images.pexels.com/photos/7989741/pexels-photo-7989741.jpeg" cost="Rs.59,000/-"/>
        </div>
        </>
    )
}
export default Mobiles;