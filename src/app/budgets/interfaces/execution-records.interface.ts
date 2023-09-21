import { user } from 'src/app/admin/interfaces/user.interface';

export interface executionRecord {
  _id: string;
  vigente: number;
  ejecutado: number;
  user: string;
  date: string;
}
export interface executionDetailesRecord {
  _id: string;
  dataLength: number;
  user: user;
  date: string;
}
