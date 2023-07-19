export interface detailDepartment {
    _id: string;
    data: execution[];
}

export interface execution {
    secretaria: Secretaria;
    programa: string;
    tipoDeGasto: TipoDeGasto;
    DA: string;
    UE: string;
    catPrg: string;
    descripcionCatPrg: string;
    presupuestoInicial: number;
    modAprobadas: number;
    presupVig: number;
    preventivo: number;
    compromiso: number;
    ejecutado: number;
    pagado: number;
    saldoDeveng: number;
}

export enum Secretaria {
    smfa = "SMFA",
}

export enum TipoDeGasto {
    actividad = "ACTIVIDAD",
    corriente = "CORRIENTE",
}