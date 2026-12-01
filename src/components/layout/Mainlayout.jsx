import { useState } from "react";
import { Kopfzeile } from "./Kopfzeile";
import { Seitenmenue } from "./Seitenmenue";
import { Navigationsleiste } from "./Navigationsleiste";
import './Mainlayout.css'

export function Mainlayout({
    haushalt,
    mitglieder,
    angemeldetesMitglied,
    aktiveSeite,
    onNavigation,
    onNeueAusgabe,
    onAbmelden,
    children
}) {
    const [istMenueOffen, setIstMenueOffen] = useState(false)

    return (
        <div className="mainlayout">
            <div className="mainlayout__kopf">
                <Kopfzeile
                    haushaltsName={haushalt.name}
                    mitglieder={mitglieder}
                    onMenueOeffnen={() => setIstMenueOffen(true)}
                />
            </div>
            <main className="mainlayout__inhalt">{children}</main>
            <div className="mainlayout__navigation">
                <Navigationsleiste
                    aktiveSeite={aktiveSeite}
                    onNavigation={onNavigation}
                    onNeueAusgabe={onNeueAusgabe}
                />
            </div>
            <Seitenmenue
                offen={istMenueOffen}
                mitglied={angemeldetesMitglied}
                onAbmelden={onAbmelden}
                onSchliessen={() => setIstMenueOffen(false)}
            />
        </div>
    )
}