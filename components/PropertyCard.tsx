//物件カード用のコンポーネント
type PropertyCardProps = {
  name: string;
  price: number;
  address: string;
  isSelected: boolean;
}

export default function PropertyCard ({name, price, address, isSelected} :PropertyCardProps){
  return (
    <div className={isSelected ? "property-card-selected" : "property-card"}>
      <p>{name}</p>
      <p>{price}</p>
      <p>{address}</p>
      {isSelected ?
        <div>選択中</div>
        :
        null
      }
    </div>
  );
}
