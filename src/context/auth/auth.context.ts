import { createContext } from "react";
import type { AuthContextState } from "./auth.type";
import { initialContextState } from "./auth.state";

export const AuthContext = createContext<AuthContextState>(initialContextState);
