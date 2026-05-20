import React from 'react'
import useTheme from '../context/theme'

export default function ThemeBtn() {

    const { themeMode, darkTheme, lightTheme } = useTheme()

    const onChangeBtn = (e) => {
        const darkModeStatus = e.currentTarget.checked

        if (darkModeStatus) {
            darkTheme()
        } else {
            lightTheme()
        }
    }

    return (

        <label className="inline-flex items-center cursor-pointer gap-3">

            <input
                type="checkbox"
                className="sr-only peer"
                onChange={onChangeBtn}
                checked={themeMode === "dark"}
            />

            <div
                className="relative w-11 h-6 bg-gray-300 rounded-full
                peer peer-checked:bg-blue-600
                after:content-['']
                after:absolute
                after:top-[2px]
                after:left-[2px]
                after:bg-white
                after:rounded-full
                after:h-5
                after:w-5
                after:transition-all
                peer-checked:after:translate-x-full"
            ></div>

            <span className="text-black dark:text-white font-medium">
                Toggle Theme
            </span>

        </label>
    )
}