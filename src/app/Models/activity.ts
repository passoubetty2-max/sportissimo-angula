export interface ActivityModel {
  id?: number;
  name: string;
  description: string;
  date_debut: string;
  date_fin: string;
  terrains: TerrainModel[];
}

export interface TerrainModel {
  id: number;
  name: string;
}

export interface ActivityResponse <T>{
  data: T;
}
