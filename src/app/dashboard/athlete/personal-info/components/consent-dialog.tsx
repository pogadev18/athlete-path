'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { ScrollArea } from '@/components/ui/scroll-area'
import { format } from 'date-fns'
import { ro } from 'date-fns/locale'

interface ConsentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  isMinor: boolean
  athleteName: string
  parentName?: string
  onAccept: () => void
}

export function ConsentDialog({ open, onOpenChange, isMinor, athleteName, parentName, onAccept }: ConsentDialogProps) {
  const [accepted, setAccepted] = useState(false)
  const signerName = isMinor && parentName ? parentName : athleteName

  const handleAccept = () => {
    if (accepted) {
      onAccept()
      onOpenChange(false)
    }
  }

  const consentText = isMinor ? (
    <div className="space-y-4">
      <h3 className="text-center">
        Formular de consimțământ privind prelucrarea datelor cu caracter personal și utilizarea imaginii minorului
      </h3>

      <p>
        Subsemnatul/a, <strong>{signerName}</strong>, în calitate de părinte/reprezentant legal al minorului{' '}
        <strong>{athleteName}</strong>,
      </p>

      <p>
        Declar pe proprie răspundere și îmi exprim acordul expres, informat și liber cu privire la utilizarea imaginii
        și datelor personale ale minorului menționat anterior, de către Athlete Path SRL, cu sediul în Cluj-Napoca,
        Aleea Azuga 3 Et. 3 Ap. 40, înregistrată la Registrul Comerțului sub nr. J20250205190000, cod fiscal 51495966,
        reprezentată legal prin Bogdan Pogăcean, în următoarele scopuri:
      </p>

      <ul className="list-disc pl-6 space-y-2">
        <li>
          comunicarea publică, prin intermediul platformelor online și rețelelor sociale gestionate de Athlete Path SRL;
        </li>
        <li>
          activități de marketing și publicitate, inclusiv publicarea fotografiilor și a detaliilor referitoare la
          performanțele sportive ale minorului;
        </li>
        <li>
          folosirea ulterioară a materialelor pentru prezentarea poveștilor de succes, pentru o perioadă maximă de 5
          (cinci) ani după încheierea campaniei.
        </li>
      </ul>

      <p>
        Datele cu caracter personal vor fi prelucrate conform legislației în vigoare, inclusiv Regulamentul (UE)
        2016/679 (GDPR), respectând principiile legalității, transparenței, securității și minimizării datelor.
      </p>

      <p>
        Prelucrarea datelor cu caracter personal se realizează în temeiul articolului 6 alineatul (1) litera (a) din
        Regulamentul (UE) 2016/679 (GDPR), respectiv consimțământul explicit al părintelui/reprezentantului legal.
      </p>

      <p>
        Sunt conștient/ă că am dreptul de acces, rectificare, ștergere sau restricționare a prelucrării datelor cu
        caracter personal, dreptul de opoziție, dreptul de portabilitate și dreptul de a retrage în orice moment
        consimțământul acordat, fără a afecta legalitatea prelucrării efectuate înainte de retragere, printr-o
        solicitare scrisă trimisă la adresa de email:{' '}
        <a href="mailto:contact@athletepath.pro" className="text-primaryOrange underline">
          contact@athletepath.pro
        </a>
        .
      </p>

      <div className="mt-6 pt-4 border-t">
        <p className="text-sm">Data: {format(new Date(), 'd MMMM yyyy', { locale: ro })}</p>
      </div>
    </div>
  ) : (
    <div className="space-y-4">
      <h3 className="text-center">
        Formular de consimțământ privind prelucrarea datelor cu caracter personal și utilizarea imaginii
      </h3>

      <p>
        Subsemnatul/a, <strong>{signerName}</strong>,
      </p>

      <p>
        Declar pe proprie răspundere și îmi exprim acordul expres, informat și liber cu privire la utilizarea imaginii
        și datelor personale, de către Athlete Path SRL, cu sediul în Cluj-Napoca, Aleea Azuga 3 Et. 3 Ap. 40,
        înregistrată la Registrul Comerțului sub nr. J20250205190000, cod fiscal 51495966, reprezentată legal prin
        Bogdan Pogăcean, în următoarele scopuri:
      </p>

      <ul className="list-disc pl-6 space-y-2">
        <li>
          comunicarea publică, prin intermediul platformelor online și rețelelor sociale gestionate de Athlete Path SRL;
        </li>
        <li>
          activități de marketing și publicitate, inclusiv publicarea fotografiilor și a detaliilor referitoare la
          performanțele sportive;
        </li>
        <li>
          folosirea ulterioară a materialelor pentru prezentarea poveștilor de succes, pentru o perioadă maximă de 5
          (cinci) ani după încheierea campaniei.
        </li>
      </ul>

      <p>
        Datele cu caracter personal vor fi prelucrate conform legislației în vigoare, inclusiv Regulamentul (UE)
        2016/679 (GDPR), respectând principiile legalității, transparenței, securității și minimizării datelor.
      </p>

      <p>
        Prelucrarea datelor cu caracter personal se realizează în temeiul articolului 6 alineatul (1) litera (a) din
        Regulamentul (UE) 2016/679 (GDPR).
      </p>

      <p>
        Sunt conștient/ă că am dreptul de acces, rectificare, ștergere sau restricționare a prelucrării datelor cu
        caracter personal, dreptul de opoziție, dreptul de portabilitate și dreptul de a retrage în orice moment
        consimțământul acordat, fără a afecta legalitatea prelucrării efectuate înainte de retragere, printr-o
        solicitare scrisă trimisă la adresa de email:{' '}
        <a href="mailto:contact@athletepath.pro" className="text-primaryOrange underline">
          contact@athletepath.pro
        </a>
        .
      </p>

      <div className="mt-6 pt-4 border-t">
        <p className="text-sm">Data: {format(new Date(), 'd MMMM yyyy', { locale: ro })}</p>
      </div>
    </div>
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Formular de consimțământ</DialogTitle>
          <DialogDescription>
            Vă rugăm să citiți cu atenție și să acceptați formularul de consimțământ
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="h-[500px] pr-4">{consentText}</ScrollArea>

        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Checkbox id="consent" checked={accepted} onCheckedChange={(checked) => setAccepted(checked as boolean)} />
            <label
              htmlFor="consent"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {isMinor ? (
                <>
                  În calitate de părinte/tutore legal, declar că am citit, înțeles și sunt de acord cu termenii
                  consimțământului de mai sus și semnez în numele minorului {athleteName}.
                </>
              ) : (
                <>Declar că am citit, înțeles și sunt de acord cu termenii consimțământului de mai sus.</>
              )}
            </label>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Anulează
          </Button>
          <Button onClick={handleAccept} disabled={!accepted}>
            Accept și semnez digital
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
