import React from 'react'

function StatisztikaKartya({
  cim,
  ertek,
  alcim,
  ikon
}: {
  cim: string
  ertek: number
  alcim: string
  ikon: string
}): React.JSX.Element {
  const formazottErtek = ertek === 0 ? '0' : String(ertek).padStart(2, '0')
  return (
    <div className="flex items-center justify-between items-center bg-[#F7F3EB] p-5 ">
      <div>
        <div className="flex items-center gap-2 text-xs text-[#797168]">
          <img src={ikon} alt={cim} className="w-6 h-6" />
          <span>{cim}</span>
        </div>

        <div className="mt-3 flex items-center gap-4">
          <span className="font-baskerville text-3xl text-[#302C2B]">{formazottErtek}</span>
          <span className="text-xs text-[#797168]">{alcim}</span>
        </div>
      </div>
      <span className="text-sm text-[#797168]">↗</span>
    </div>
  )
}

export default StatisztikaKartya
