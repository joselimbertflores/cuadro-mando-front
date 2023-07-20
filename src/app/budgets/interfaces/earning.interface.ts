export interface currentEarning {
    lastRecord: LastRecord;
    earning: earning;
    yearProjection: earning;
    monthProjection: earning;
}

export interface earning {
    ACTIVIDADES: number;
    TASAS: number;
    VEHICULOS: number;
    INMUEBLES: number;
}

export interface LastRecord {
    _id: string;
    user: string;
    date: string;
}
