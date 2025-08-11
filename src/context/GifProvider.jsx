import { createContext, useState, useEffect, useContext } from 'react'
import { fetchGifs, getLocalStorage, setLocalStorage } from '../utils'

const MAX_GIFS = 12

const GifContext = createContext()

export const useGifs = () => {
	return useContext(GifContext)
}

export const GifProvider = ({ children }) => {
	const [gifs, setGifs] = useState([])
	const [loading, setLoading] = useState(true)

	const storedData = getLocalStorage('lockedGifs')
	const [lockedGifs, setLockedGifs] = useState(storedData ? JSON.parse(storedData) : {})

	const toggleGifLock = (gif, index) => {
		if (lockedGifs[index]) {
			const { [index]: _, ...rest } = lockedGifs
			setLockedGifs(rest)
		} else {
			setLockedGifs({ ...lockedGifs, [index]: gif })
		}
	}

	useEffect(() => {
		setLocalStorage('lockedGifs', JSON.stringify(lockedGifs))
	}, [lockedGifs])

	const loadGifs = async () => {
		setLoading(true)
		const total = MAX_GIFS - Object.keys(lockedGifs).length

		try {
			const fetdchedGifs = await fetchGifs(total)
			setGifs(assembleGifsData(fetdchedGifs))
		} catch(error) {
			console.error(error)
		} finally {
			setLoading(false)
		}
	}

	const assembleGifsData = (fetchedGifs) => {
		const sortedNewGifs = fetchedGifs.slice().sort((a, b) => 
			new Date(b.import_datetime) - new Date(a.import_datetime)
		)

		const newGifsData = []
		Object.keys(lockedGifs).map(Number).forEach((i) => {
			newGifsData[i] = lockedGifs[i]
		})
		
		let index = 0
		for (let i = 0; i < MAX_GIFS; i++) {
			if (!newGifsData[i]) {
				newGifsData[i] = sortedNewGifs[index++]
			}
		}

		return newGifsData
	}

	useEffect(() => {
		loadGifs()
	}, [])

	return (
		<GifContext.Provider value={{ gifs, loading, loadGifs, toggleGifLock, lockedGifs }}>
			{children}
		</GifContext.Provider>
	)
}