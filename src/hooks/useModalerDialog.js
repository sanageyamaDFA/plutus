import { useEffect, useRef } from 'react'

export function useModalerDialog(offen) {
    const dialogRef = useRef(null)

    useEffect(() => {
        const dialog = dialogRef.current
        if (offen && !dialog.open) {
            dialog.showModal()
        } else if (!offen && dialog.open) {
            dialog.close()
        }
    }, [offen])

    return dialogRef
}