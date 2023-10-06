export interface projectionCollection {
  _id: string;
  year: number;
  months: {
    ACTIVIDADES: number;
    TASAS: number;
    VEHICULOS: number;
    INMUEBLES: number;
  }[];
}
