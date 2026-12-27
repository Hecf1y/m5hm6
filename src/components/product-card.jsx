import { Card } from "antd";

export function ProductCard(props) {
  const { name, description, image, loading } = props;

  return (
    <Card
      hoverable
      loading={loading}
      variant="borderless"
      style={{ width: 240 }}
      cover={<img draggable={false} alt={name} src={image} />}
    >
      <Card.Meta title={name} description={description} />
    </Card>
  );
}
