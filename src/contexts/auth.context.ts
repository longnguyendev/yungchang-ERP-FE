import { Dispatch, SetStateAction } from "react";
import { UserAccount } from "@/generated";
import { createContext } from "react";

export type User = Omit<UserAccount, "__typename">;

interface AuthContextProps {
  token: string;
  isAuth: boolean;
  signIn: (accessToken: string) => void;
  signOut: () => void;
  user?: User;
  setUser: Dispatch<SetStateAction<User | undefined>>;
}

const initAuthContext: AuthContextProps = {
  token: "",
  isAuth: false,
  user: undefined,
  signIn: () => {},
  signOut: () => {},
  setUser: () => {},
};

export const AuthContext = createContext<AuthContextProps>(initAuthContext);
