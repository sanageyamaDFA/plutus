import './Einzellayout.css'

export function Einzellayout({ children }) {
    return (
        <div className="app">
            <div className="einzellayout">{children}</div>
        </div>
    )
}