import { useEffect, useState } from 'react'
import { ThemeContext } from './context/theme'
import ThemeBtn from './components/themeBtn'
import Card from './components/card'

function App() {

    const [themeMode, setThemeMode] = useState("light")

    const darkTheme = () => {
        setThemeMode("dark")
    }

    const lightTheme = () => {
        setThemeMode("light")
    }

    useEffect(() => {
        document.documentElement.className = themeMode
    }, [themeMode])

    return (

        <ThemeContext.Provider value={{ themeMode, darkTheme, lightTheme }}>

            <div className="flex flex-wrap min-h-screen items-center justify-center bg-white dark:bg-black text-black dark:text-white duration-200">

                <div className="w-full">

                    <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                        <ThemeBtn />
                    </div>

                    <div className="w-full max-w-sm mx-auto">
                        <Card />
                    </div>

                </div>

            </div>

        </ThemeContext.Provider>
    )
}

export default App