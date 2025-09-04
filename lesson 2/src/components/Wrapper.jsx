import { Card } from "antd";


export const WrapperCard = ({name, age, city, img}) => {
   
  return (
    <div>
      <Card
        hoverable
        style={{ width: 240 }}
        cover={
          <img
            alt="example"
            src={img}
          />
        }
      >
        <h2>
            {name}
        </h2>
        <p>{age}</p>
        <p>{city}</p>
      </Card>
    </div>
  );
};
