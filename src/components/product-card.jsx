import { Card } from "antd";
import styles from "./product-card.module.css";

export function ProductCard(props) {
  const { name, description, image, price, loading } = props;

  return (
    <Card
      hoverable
      loading={loading}
      variant="borderless"
      className={styles.card}
      cover={<img className={styles.image} draggable={false} alt={name} src={image} />}
    >
      <Card.Meta
        title={name}
        description={
          <>
            <div className={styles.description}>{description}</div>
            {price !== undefined && (
              <div className={styles.price}>{price.toLocaleString("ru-RU")}</div>
            )}
          </>
        }
      />
    </Card>
  );
}
