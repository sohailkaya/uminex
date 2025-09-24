"use client";
import React, { createContext, useEffect, useReducer, ReactNode } from "react";
import { panelReducer, initialPanelState, PanelState, PanelAction } from "./panel.reducer";
import {useTheme} from "next-themes";

export interface PanelContextType extends PanelState {
    theme: string;
    setTheme: (theme: string) => void;
    dispatch: React.Dispatch<PanelAction>;
}


export const PanelContext = createContext<PanelContextType | undefined>(undefined);

export const PanelProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    // Use useLocalStorage directly
    const { theme, setTheme }=  useTheme();

    // Panel state (without theme because it's separate)
    const [state, dispatch] = useReducer(panelReducer, {
        ...initialPanelState
    });

    return (
        <PanelContext.Provider value={{
            ...state,
            theme: theme ?? 'light',
            setTheme,
            dispatch,
        }}>
            {children}
        </PanelContext.Provider>
    );
};
