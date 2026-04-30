export interface UserModel {
  message?: string;

  user?: {
    id: number;
    name: string | null;
    email: string | null;
    email_verified_at: string | null;
    created_at: string | null;
    updated_at: string | null;
  };

  token?: string;

  errors?: {
    email: string[];
  };
}
