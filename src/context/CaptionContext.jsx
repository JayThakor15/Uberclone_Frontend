
import React, { useState, createContext } from 'react'
export const CaptionDataContext = createContext()
const CaptionContext = ({children}) => {

    const [caption, setcaption] = useState(null)
    const [isLoading, setisLoading] = useState(false)
    const [error, seterror] = useState(null)

    const updateCaption = (captionData) => {
        setcaption(captionData)
    }

    const value = {
        caption,
        setcaption,
        isLoading,
        setisLoading,
        error,
        seterror,
        updateCaption
    }
  return (
    <CaptionDataContext.Provider value={value}>
        {children}
    </CaptionDataContext.Provider>
  )
}

export default CaptionContext