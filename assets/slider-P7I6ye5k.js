var e=`import { useState } from 'react'

import { Slider } from '@/components/ui/slider'

/** A single value, a range with two named thumbs, a fill drawn from the middle, and disabled. */
export default function Sliders() {
  const [volume, setVolume] = useState([60])
  const [trim, setTrim] = useState([20, 80])
  const [balance, setBalance] = useState([-30])
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Slider value={volume} onValueChange={setVolume} aria-label="Volume" />
      <Slider value={trim} onValueChange={setTrim} thumbLabels={['Start', 'End']} />
      <Slider value={balance} onValueChange={setBalance} min={-100} max={100} origin={0} aria-label="Brightness" />
      <Slider defaultValue={[40]} disabled aria-label="Disabled" />
    </div>
  )
}
`;export{e as default};