import React, { useRef, useState } from 'react'
import datum from '@renderer/assets/datum.png'
import StatisztikaKartya from '@renderer/components/StatisztikaKartya'
import tanariIkon from '@renderer/assets/TanarIkon.png'
import emailIkon from '@renderer/assets/Email.png'
import panaszIkon from '@renderer/assets/Panaszok.png'
import { OldalNev } from '@renderer/components/AdminNavigacio'
function AttekintesOldal({
  onOldalValtas
}: {
  onOldalValtas: (oldal: OldalNev) => void
}): React.JSX.Element {
  const [olvasatlan, setOlvasatlan] = useState(null)
  const [ido, setIdo] = useState<Date>(new Date())
  const [osszesito, setOsszesito] = useState<{
    tanariKerelmek?: number
    ujJelentkezesMa?: number
    panaszok?: number
    kiemeltPanasz?: number
    adminEmailek?: number
    megvalaszolatlanUzenet?: number
  } | null>(null)
  const [emailek, setEmailek] = useState<
    { id: number; felado: string; targy: string; idopont: string; olvasott: boolean }[]
  >([])
  const [naplo, setNaplo] = useState<
    {
      id: number
      idopont: string
      tipus: string
      esemeny: string
      felhasznalo: string
      allapot: string
      kiemelt: boolean
    }[]
  >([])
  const [statisztika, setStatisztika] = useState<{
    elsoDb?: number
    elsoSzazalek?: number
    masodikDb?: number
    masodikSzazalek?: number
    harmadikDb?: number
    harmadikSzazalek?: number
  } | null>(null)
  const dateInputRef = useRef<HTMLInputElement>(null)
  const dateTime = ido.toLocaleDateString('hu-HU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  const inputErtek = ido.toISOString().split('T')[0]
  const handleDatumValtas = (ujDatum: string): void => {
    if (ujDatum) setIdo(new Date(ujDatum))
  }
  const kezdoDatum = new Date(ido)
  kezdoDatum.setDate(ido.getDate() - 29)
  const kezdoDatumStatisztika = kezdoDatum.toLocaleDateString('hu-HU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
  const vegDatumStatisztika = ido.toLocaleDateString('hu-HU', {
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="space-y-5 pb-10">
      <div className="flex justify-end">
        <div className="relative">
          <button
            type="button"
            onClick={() => dateInputRef.current?.showPicker()}
            className="border border-[#D5CEC2] px-3.5 py-1.5 text-xs text-[#302C2B] bg-[#FFFCF6] flex items-center gap-2"
          >
            <img className="w-6" src={datum} alt="Dátum" />
            <span>{dateTime}</span>
          </button>
          <input
            type="date"
            ref={dateInputRef}
            value={inputErtek}
            onChange={(e) => handleDatumValtas(e.target.value)}
            className="invisible absolute right-0 bottom-0 h-0 w-0"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 border-t border-b border-r border-[#D5CEC2] divide-x divide-[#D5CEC2]">
        <StatisztikaKartya
          cim="Tanári kérelmek"
          ertek={osszesito?.tanariKerelmek ?? 0}
          alcim={`${osszesito?.ujJelentkezesMa ?? 0} új jelentkezés ma`}
          ikon={tanariIkon}
        />
        <StatisztikaKartya
          cim="Panaszok"
          ertek={osszesito?.panaszok ?? 0}
          alcim={`${osszesito?.kiemeltPanasz ?? 0} kiemelt figyelmet igényel`}
          ikon={panaszIkon}
        />
        <StatisztikaKartya
          cim="Admin e-mailek"
          ertek={osszesito?.adminEmailek ?? 0}
          alcim={`${osszesito?.megvalaszolatlanUzenet ?? 0} megválaszolatlan üzenet`}
          ikon={emailIkon}
        />
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="flex flex-col justify-between border border-[#D5CEC2] bg-[#FFFCF6] p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-baskerville text-xl text-[#302C2B]">Statiszika</h2>
            <span className="text-xs text-[#797168]">Elmúlt 30 nap</span>
          </div>
          <div className="my-6 flex items-center justify-between gap-6">
            <div className="flex h-36 w-36 shrink-0 items-center justify-center border border-dashed border-[#D5CEC2] text-xs text-[#797168]">
              <button
                type="button"
                onClick={() => onOldalValtas('Statisztika')}
                className="text-center hover:text-[#302C2B] cursor-pointer"
              >
                Ide fog kerulni a statisztika
              </button>
            </div>
            <div className="flex-1 space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#74485F]" />
                  <span className="font-medium text-[#302C2B]">{statisztika?.elsoDb ?? ''}</span>
                </div>
                <span className="text-[#797168]">{statisztika?.elsoSzazalek ?? ''}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#BE9CAB]" />
                  <span className="font-medium text-[#302C2B]">{statisztika?.masodikDb ?? ''}</span>
                </div>
                <span className="text-[#797168]">{statisztika?.masodikSzazalek ?? ''}%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ECE2E6]" />
                  <span className="font-medium text-[#302C2B]">
                    {statisztika?.harmadikDb ?? ''}
                  </span>
                </div>
                <span className="text-[#797168]">{statisztika?.harmadikSzazalek ?? ''}%</span>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-[#797168]">
            {kezdoDatumStatisztika} - {vegDatumStatisztika}
          </p>
        </div>

        <div className="col-span-2 border border-[#D5CEC2] bg-[#FFFCF6] p-6">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-baskerville text-xl text-[#302C2B]">Admin emailek</h2>
              <p className="mt-2 text-xs text-[#797168]">Legutóbbi beérkezett üzenetek</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <button
                type="button"
                onClick={() => onOldalValtas('AdminEmailek')}
                className="text-xs text-[#797168] hover:text-[#302C2B]"
              >
                Összes üzenet →
              </button>
              <span className="border border-[#D5CEC2] bg-[#ECE2E6] px-2.5 py-0.5 text-[11px] text-[#74485F]">
                {olvasatlan ? `${olvasatlan} olvasatlan` : 'Nincs új üzenet'}
              </span>
            </div>
          </div>

          <div className="mt-4 divide-y divide-[#EFE9DF]">
            {emailek.length === 0 ? (
              <p className="py-8 text-center text-xs text-[#797168]">
                Nincs megjelenithető üzenet.
              </p>
            ) : (
              emailek.map((email) => (
                <div key={email.id} className="flex items-center justify-between py-3.5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D5CEC2] bg-[#F7F3EB] text-xs font-medium text-[#74485F]">
                      {email.felado
                        .split(' ')
                        .map((szo) => szo[0])
                        .join('')}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#302C2B]">{email.felado}</p>
                      <p className="mt-1 text-xs text-[#797168]">{email.targy}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="text-[11px] text-[#797168]">{email.idopont}</span>
                    {!email.olvasott && <span className="h-1.5 w-1.5 rounded-full bg-[#74485F]" />}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="border border-[#D5CEC2] bg-[#FFFCF6] p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-baskerville text-xl text-[#302C2B]">Tevékenységnapló</h2>
          <button
            type="button"
            onClick={() => onOldalValtas('Naplo')}
            className="text-xs text-[#797168] hover:text-[#302C2B]"
          >
            Teljes napló →
          </button>
        </div>

        <table className="mt-4 w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#EFE9DF] text-[10px] uppercase tracking-wider text-[#797168]">
              <th className="pb-2.5 font-normal">Időpont</th>
              <th className="pb-2.5 font-normal">Típus</th>
              <th className="pb-2.5 font-normal">Esemény</th>
              <th className="pb-2.5 font-normal">Felhasználó</th>
              <th className="pb-2.5 text-right font-normal">Állapot</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFE9DF]">
            {naplo.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-xs text-[#797168]">
                  Nincs megjelenithető naplóbejegyzés.
                </td>
              </tr>
            ) : (
              naplo.map((sor) => (
                <tr key={sor.id}>
                  <td className="py-3 text-[#797168]">{sor.idopont}</td>
                  <td className="py-3 text-[#797168]">{sor.tipus}</td>
                  <td className="py-3 text-[#302C2B]">{sor.esemeny}</td>
                  <td className="py-3 text-[#797168]">{sor.felhasznalo}</td>
                  <td className="py-3 text-right">
                    <span
                      className={`border border-[#D5CEC2] px-2.5 py-0.5 text-[11px] ${
                        sor.kiemelt ? 'bg-[#ECE2E6] text-[#74485F]' : 'bg-[#F7F3EB] text-[#797168]'
                      }`}
                    >
                      {sor.allapot}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AttekintesOldal
