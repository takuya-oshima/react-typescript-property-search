//1件の物件をマップ上に表示するUI
type PropertyMarkerProps = {
  name: string;
  isSelected: boolean;
  onClick: () => void;
  lat: number;
  lng: number;
}

export default function PropertyMarker({name, isSelected, onClick, lat, lng}: PropertyMarkerProps) {
  return(
    <li onClick={onClick}>
      {isSelected
        ? <div>
            <p>{name} 選択中</p>
            <p>緯度{lat}</p>
            <p>経度：{lng}</p>
          </div>
        :
          <div>
            <p>{name}</p>
            <p>緯度{lat}</p>
            <p>経度：{lng}</p>
          </div>
      }
    </li>
  );
}
