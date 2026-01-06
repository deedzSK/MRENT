export interface City {
  id: number;
  name: string;
  people: string;
  labelOffset?: {
    desktop?: string;
    mobile?: string;
  };
}

export interface Light {
  top: number;
  left: number;
  color: string;
  size: number;
  city?: City; // на карте может быть undefined
}
