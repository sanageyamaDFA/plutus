import { useId } from 'react'
import { useModalerDialog } from '../../hooks/useModalerDialog'
import './Bottomsheet.css'

export function Bottomsheet({ offen, titel, onSchliessen, children }) {
    const dialogRef = useModalerDialog(offen)
    const titelId = useId()

    function schliesseBeiKlickDaneben(ereignis) {
        if (ereignis.target === ereignis.currentTarget) {
            onSchliessen()
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="bottomsheet"
            aria-labelledby={titelId}
            onClose={onSchliessen}
            onClick={schliesseBeiKlickDaneben}
        >
            <div className="bottomsheet__inhalt">
                <span className="bottomsheet__griff" aria-hidden="true" />
                <h2 id={titelId} className="bottomsheet__titel">
                    {titel}
                </h2>
                {children}
            </div>
        </dialog>
    )
}