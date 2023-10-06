export interface groupedCollection {
  lastRecord: {
    user: string;
    date: string;
  };
  collection: amountByItems;
  yearProjection: amountByItems;
  monthProjection: amountByItems;
}

export interface groupedCollectionPerMounth {
  _id: number;
  ACTIVIDADES: number;
  TASAS: number;
  VEHICULOS: number;
  INMUEBLES: number;
}

interface amountByItems {
  _id: null;
  ACTIVIDADES: number;
  TASAS: number;
  VEHICULOS: number;
  INMUEBLES: number;
}
