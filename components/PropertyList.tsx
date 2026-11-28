import PropertyCard from './PropertyCard'
import type { Property } from '../types/property';

//物件リスト用のコンポーネント
type PropertyListProps = {
  selectedId: number | null;
  onSelect: (id: number) => void;
  properties: Property[];
}

export default function PropertyList({selectedId, onSelect, properties}: PropertyListProps) {
  return (
    <div>
      <p>検索結果：{properties.length}件</p>

      {properties.length === 0 ? (
        <p>該当する物件がありません</p>
      ) : (
        <ul>
          {properties.map((filteredBukken) => (
            <li
              key={filteredBukken.id}
              onClick={() => {
                onSelect(filteredBukken.id);
              }}
            >
              <PropertyCard
                name={filteredBukken.name}
                price={filteredBukken.price}
                address={filteredBukken.address}
                isSelected={selectedId === filteredBukken.id}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
