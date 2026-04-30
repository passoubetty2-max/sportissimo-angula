import { User } from "./user";

export interface AbonnementShow {
  id: number;
  user_id: number;
  uuid: string;
  nbre_mois: number;
  start_date: string;
  end_date: string;
  statut_abonnement: string;
  created_at: string;
  updated_at: string;
  user: User;
}
