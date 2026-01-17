import Flyer from "./flyer"
import Header from "./Header"

function App() {
    return (
        
        <div>
          
            <Header className="header"/>
            <div className="flyers">
              <Flyer
                img="/src/assets/1.png"
                name="Logos"
                price="N13000"
                
            />
            <Flyer
                img="/src/assets/2.png"
                name="Busines Notification"
                price="N15000"
               
            />
            <Flyer
                img="/src/assets/3.jpg"
                name="Advert Flyer"
                price="N15000"
            />
            <Flyer 
                img="/src/assets/5.png"
                name="Wedding Notification"
                price="N15000"
            />
            </div> 
            
        </div>
    )
}

export default App
