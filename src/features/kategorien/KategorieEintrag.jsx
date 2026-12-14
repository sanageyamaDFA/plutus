import './KategorieEintrag.css'
import { ChevronRight } from "lucide-react"
import { formatiereEuro } from "../../shared/lib/zahlenformat"
import { KategorieSymbol } from './KategorieSymbol'
import { Anteilsbalken } from '../../shared/ui/Anteilsbalken'


export function KategorieEintrag({ name, symbol, farbe, betrag, anteil, onClick }) {
    return (
        <button className="kategorie-eintrag" onClick={onClick}>
            <KategorieSymbol symbol={symbol} farbe={farbe} />
            <span className="kategorie-eintrag__text">
                <span className="kategorie-eintrag__name">{name}</span>
                <Anteilsbalken anteil={anteil} farbe={farbe} />
            </span>
            <span className="kategorie-eintrag__werte">
                <span className="kategorie-eintrag__betrag">{formatiereEuro(betrag)}</span>
                <span className="kategorie-eintrag__anteil">{Math.round(anteil)} %</span>
            </span>
            <ChevronRight className="kategorie-eintrag__pfeil" />
        </button>

    )
}