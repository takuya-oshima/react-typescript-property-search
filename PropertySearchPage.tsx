import { useState } from 'react';
import PropertyList from './components/PropertyList'
import PropertyMap from './components/PropertyMap'
import { bukkens } from './data/properties';


//物件検索ページのコンポーネント
export default function PropertySearchPage() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [area, setArea] = useState("");
  const [maxPrice, setMaxPrice] = useState(100000);
  const filteredBukkens = bukkens.filter((bukken) => {
    return (
      bukken.price <= maxPrice &&
      (
        area === "" ||
        bukken.address === area
      )
    );
  });
  const selectedProperty = filteredBukkens.find((bukken) => {
    return(
      bukken.id === selectedId
    );
  });

  return(
    <div>
      <select
        value={area}
        onChange={(event) => {
          setArea(event.target.value);
          setSelectedId(null);
        }}
      >
        <option value="">すべて</option>
        <option value="埼玉県和光市白子">和光市</option>
        <option value="埼玉県草加市">草加市</option>
      </select>
      <select
        value={maxPrice}
        onChange={(event) => {
          setMaxPrice(Number(event.target.value));
          setSelectedId(null);
        }}
      >
        <option value="80000">80,000円</option>
        <option value="100000">100,000円</option>
        <option value="120000">120,000円</option>
      </select>
      <PropertyList
        selectedId={selectedId}
        onSelect={setSelectedId}
        properties={filteredBukkens}
      />
      <PropertyMap
        selectedId={selectedId}
        onSelect={setSelectedId}
        properties={filteredBukkens}
        selectedProperty={selectedProperty}
      />
    </div>
  );
}














