import "./App.css";
import { Card } from "./components/Card";
import { WrapperCard } from "./components/Wrapper";
import cards from "./db/data.json";
import mySelf from "./db/myself.json";

function App() {
  console.log(cards[0].city);

  return (
    <>
      {cards.map((el) => (
        <Card
          city={el.address.city}
          name={el.name}
          age={el.age}
          bool={el.active}
          image={el.image}
          key={el.id}
        />
      ))}
      <WrapperCard
        name={mySelf.name}
        age={mySelf.age}
        city={mySelf.city}
        img={mySelf.img}
      />
    </>
  );
}

export default App;
