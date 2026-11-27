import Card from "./Card";

function Cosmetics() {
  return (
    <>
     <h1>Cosmetics</h1>
    <div className="cosmetics">
      <Card name="Foundation" image="https://images.pexels.com/photos/8981522/pexels-photo-8981522.jpeg" cost="Rs.899/-"/>
      <Card name="Lipstick" image="https://images.pexels.com/photos/14444882/pexels-photo-14444882.jpeg" cost="Rs.499/-"/>
      <Card name="Powder" image="https://images.pexels.com/photos/10044948/pexels-photo-10044948.jpeg" cost="Rs.599/-"/> 
      </div>
    </>
  )
}

export default Cosmetics;