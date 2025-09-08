import React from "react";
import { Card, Button, Row, Col } from "antd";

export const App2 = () => {
  const products = [
    { id: 1, title: "iPhone 15 Pro" },
    { id: 2, title: "MacBook Air M3" },
    { id: 3, title: "Apple Watch Ultra" },
    { id: 4, title: "AirPods Pro" },
  ];

  const images = [
    "https://picsum.photos/300/200?random=1",
    "https://picsum.photos/300/200?random=2",
    "https://picsum.photos/300/200?random=3",
    "https://picsum.photos/300/200?random=4",
  ];

  return (
    <div style={{ padding: 24 }}>
      <Row gutter={[16, 16]}>
        {products.map((product) => {
          const randomImage = images[Math.floor(Math.random() * images.length)];
          return (
            <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
              <Card
                hoverable
                cover={<img alt={product.title} src={randomImage} />}
              >
                <h3>{product.title}</h3>
                <Button
                  type="primary"
                  onClick={() =>
                    console.log(`ID: ${product.id}, Title: ${product.title}`)
                  }
                >
                  Buy now
                </Button>
              </Card>
            </Col>
          );
        })}
      </Row>
    </div>
  );
};
