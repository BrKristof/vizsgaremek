import { AdminAuthProvider, useAdminAuth } from '@renderer/context/AdminAuthContext'
import React, { useState, useEffect } from 'react'
import { AdminVedettUtvonal } from './components/AdminVedettUtvonal'
import { AdminNavigacio, OldalNev } from './components/AdminNavigacio'
import tutorlyLogo from '@renderer/assets/tutorlyLogo.png'
import ora from '@renderer/assets/Óra.png'
import kilepesIcon from '@renderer/assets/kilepes.png'
import kilepesIconHover from '@renderer/assets/kilepesHover.png'
import AttekintesOldal from '@renderer/pages/AttekintesOldal'

function BelsoFelulet(): React.JSX.Element {
  const [aktivOldal, setAktivOldal] = useState<OldalNev>('AdminAttekintes')
  const { kilep } = useAdminAuth()
  const [hatralevoMasodperc, setHatralevoMasodperc] = useState<number>(30 * 60)

  const aktivitasJelzes = (): void => {
    setHatralevoMasodperc(30 * 60)
  }

  const handleOldalValtas = (ujOldal: OldalNev): void => {
    setAktivOldal(ujOldal)
    aktivitasJelzes()
  }

  useEffect(() => {
    const idozito = setInterval(() => {
      setHatralevoMasodperc((elozo) => {
        if (elozo <= 1) {
          clearInterval(idozito)
          kilep()
          return 0
        }
        return elozo - 1
      })
    }, 1000)

    return () => clearInterval(idozito)
  }, [kilep])

  const percek = Math.floor(hatralevoMasodperc / 60)
  const masodpercek = String(hatralevoMasodperc % 60).padStart(2, '0')

  return (
    <>
      <AdminVedettUtvonal>
        <div className="flex mt-3 mx-10 items-center justify-between">
          <div className="flex items-center gap-4">
            <img className="w-12" src={tutorlyLogo} alt="Tutorly logó" />
            <h1 className="gap-4 font-baskerville text-[23px] leading-[1.45]">Tutorly</h1>
            <p className="gap-4">ADMINISZTRÁCIÓ</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 mr-5">
              <img className="w-6" src={ora} alt="Óra" />
              <p>
                Session: {percek}p {masodpercek}mp
              </p>
            </div>
            <div className="flex items-center gap-2 border border-[#D5CEC2] px-3 py-1.5 p-1 bg-[#FFFCF6] hover:bg-[#EFE9DF] group">
              <img src={kilepesIcon} className="w-6 group-hover:hidden" alt="kilepesIcon" />
              <img
                src={kilepesIconHover}
                className="hidden w-6 group-hover:block"
                alt="kilepesIcon kijelőlve"
              />
              <button onClick={kilep}>Kijelentkezés</button>
            </div>
          </div>
        </div>
        <hr className="border-t border-black mt-2" />
        <AdminNavigacio aktivOldal={aktivOldal} onOldalValtas={handleOldalValtas} />
        <main className="mx-10 mt-6">
          {aktivOldal === 'AdminAttekintes' && (
            <AttekintesOldal onOldalValtas={handleOldalValtas} />
          )}
        </main>
      </AdminVedettUtvonal>
    </>
  )
}

function App(): React.JSX.Element {
  return (
    <AdminAuthProvider>
      <BelsoFelulet />
    </AdminAuthProvider>
  )
}

export default App
