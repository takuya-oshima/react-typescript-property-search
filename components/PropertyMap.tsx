import { useEffect } from 'react';
import PropertyMarker from './PropertyMarker'
import type { Property } from '../types/property';

//物件マップ用のコンポーネント
type PropertyMapProps = {
  selectedId: number | null;
  onSelect: (id: number) => void;
  properties: Property[];
  selectedProperty: Property | undefined;
}

export default function PropertyMap({selectedId, onSelect, properties, selectedProperty}: PropertyMapProps){
  useEffect(() => {
    if(selectedProperty){
      console.log(
        "地図を移動します",
        "緯度：",
        selectedProperty.lat,
        "経度：",
        selectedProperty.lng
      )
    } else {
      console.log("選択物件がありません");
    };
  }, [selectedProperty]);
  const centerLat = selectedProperty
    ? selectedProperty.lat
    : properties[0]
      ? properties[0].lat
      : 0
  const centerLng = selectedProperty
    ? selectedProperty.lng
    : properties[0]
      ? properties[0].lng
      : 0
  return(
    <div>
      <div>
        <div>地図中心</div>
        <div>緯度：{centerLat}</div>
        <div>経度：{centerLng}</div>
      </div>
      {selectedProperty
        ? <div>
            <p>{selectedProperty.name}</p>
            <p>{selectedProperty.lat}</p>
            <p>{selectedProperty.lng}</p>
          </div>
        : <p>物件未選択</p>
      }
      <ul>
        {properties.map((property) => (
          <PropertyMarker
            key={property.id}
            name={property.name}
            isSelected={property.id === selectedId}
            onClick={() => {
              onSelect(property.id)
            }}
            lat={property.lat}
            lng={property.lng}
          />
        ))}
      </ul>
    </div>
  );
}
