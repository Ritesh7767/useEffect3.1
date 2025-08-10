import { useState } from 'react'
import ThemeBox from './ThemeBox'

const ThemeApp = () => {
    const [theme, setTheme] = useState(false)

  return (
    <>
        <div className='toggle'>
            <span 
                onClick={() => setTheme(!theme)}
                style={{
                    transform: `translateX(${theme ? 100 : 0}%)`
                }}
            ></span>
        </div>
        <ThemeBox theme={theme} />
        <ThemeBox theme={theme} />
        <ThemeBox theme={theme} />
        <ThemeBox theme={theme} />
    </>
  )
}

export default ThemeApp