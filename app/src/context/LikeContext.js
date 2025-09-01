import { createContext, useContext, useEffect, useReducer } from "react";

const LikeContext = createContext()

const likeReducer = (state, action) => {
    switch (action.type) {
        case "ADD":
            return [...state, action.product]

        case "REMOVE":
            return state.filter(p => p.id !== action.id)

        case "UPDATE":
            return action.products

        default:
            return state
    }
}

export function LikeProvider({children}) {

    const initLike = () => {
        const likeLS = localStorage.getItem("like")
        return likeLS ? JSON.parse(likeLS) : []
    }

    const [like, dispatch] = useReducer(likeReducer, [], initLike)

    useEffect(() => {
        localStorage.setItem("like", JSON.stringify(like))
    }, [like])

    return (
        <LikeContext.Provider value={{like, dispatch}}>
            {children}
        </LikeContext.Provider>
    )
}

export const useLike = () => useContext(LikeContext)