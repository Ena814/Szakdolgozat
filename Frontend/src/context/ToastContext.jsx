import { createContext, useContext, useState } from "react";

const showToastContext = createContext(null);

export function ShowToastProvider({ children }) {
    const [toast, setToast] = useState({
        show: false,
        message: "",
        type: "success",
    });
    const showToast = (message, type = "success") => {
        setToast({ show: true, message, type });
    };

    const hideToast = () => {
        setToast({ ...toast, show: false });
    };
    return (
        <showToastContext.Provider value={{ showToast, hideToast, toast }}>
            {children}
        </showToastContext.Provider>
    );
}

export const useShowToast = () => useContext(showToastContext);