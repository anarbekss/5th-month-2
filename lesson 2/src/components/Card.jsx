import { Card as CardAntd } from "antd";

export const Card = ({ name, age, city, bool, image }) => {
  const dfPhoto =
    "https://upload.wikimedia.org/wikipedia/commons/8/83/Default-Icon.jpg";

    console.log(city, 'bbbbbbb');
  return (
    bool && (
        <CardAntd
          hoverable
          style={{ width: 240 }}
          cover={<img alt="example" src={image || dfPhoto} />}
        >
          <div>
            <h2>Name: {name}</h2>
            <p>Age: {age}</p>
            <p>City: {city}</p>
            <p>Active: {bool ? "Yes" : "No"}</p>
          </div>
        </CardAntd>
      )
      
)};
