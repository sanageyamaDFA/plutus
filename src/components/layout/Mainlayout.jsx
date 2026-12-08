import { useState } from "react";
import { Kopfzeile } from "./Kopfzeile";
import { Seitenmenue } from "./Seitenmenue";
import { Navigationsleiste } from "./Navigationsleiste";
import { Haushaltswahl } from "./Haushaltswahl";
import './Mainlayout.css'

export function Mainlayout({
    haushalt,
    mitglieder,
    angemeldeterNutzer,
    haushalte,
    aktiverHaushaltId,
    onHaushaltWechsel,
    aktiveSeite,
    onNavigation,
    onNeueAusgabe,
    onAbmelden,
    children
}) {
    const [istMenueOffen, setIstMenueOffen] = useState(false)
    const [istHaushaltswahlOffen, setIstHaushaltswahlOffen] = useState(false)

    function wechsleHaushalt(haushaltId) {
        setIstHaushaltswahlOffen(false)
        onHaushaltWechsel(haushaltId)
    }

    return (
        <div className="mainlayout">
            <div className="mainlayout__kopf">
                <Kopfzeile
                    haushaltsName={haushalt.name}
                    mitglieder={mitglieder}
                    onMenueOeffnen={() => setIstMenueOffen(true)}
                    onHaushaltswahlOeffnen={() => setIstHaushaltswahlOffen(true)}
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
                nutzer={angemeldeterNutzer}
                onAbmelden={onAbmelden}
                onSchliessen={() => setIstMenueOffen(false)}
            />

            <Haushaltswahl
                offen={istHaushaltswahlOffen}
                haushalte={haushalte}
                aktiveId={aktiverHaushaltId}
                onAuswahl={wechsleHaushalt}
                onSchliessen={() => setIstHaushaltswahlOffen(false)}
            />
        </div>
    )
}