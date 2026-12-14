import { LogOut } from 'lucide-react'
import { useModalerDialog } from '../../shared/hooks/useModalerDialog'
import { Avatar } from '../../shared/ui/Avatar'
import './Seitenmenue.css'

export function Seitenmenue({ offen, nutzer, onAbmelden, onSchliessen }) {
    const dialogRef = useModalerDialog(offen)

    function schliesseBeiKlickDaneben(ereignis) {
        if (ereignis.target === ereignis.currentTarget) {
            onSchliessen()
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="seitenmenue"
            aria-label="Menü"
            onClose={onSchliessen}
            onClick={schliesseBeiKlickDaneben}
        >
            <div className="seitenmenue__inhalt">
                <div className="seitenmenue__kopf">
                    <Avatar initial={nutzer.initial} name={nutzer.name} farbe={nutzer.farbe} />
                    <p className="seitenmenue__name">{nutzer.name}</p>
                    <p className="seitenmenue__email">{nutzer.email}</p>
                </div>

                <button className="seitenmenue__abmelden" onClick={onAbmelden}>
                    <LogOut />
                    Abmelden
                </button>
            </div>
        </dialog>
    )
}