const API_KEY = 'TnANcre7QP19DFxOVDgWI1AqHcr3tHLd'

export const fetchGifs = async (limit) => {
	const offset = Math.floor(Math.random() * 100)

	try {
		const response = await fetch(
			`https://api.giphy.com/v1/gifs/trending?api_key=${API_KEY}&limit=${limit}&offset=${offset}&rating=g`
		);

		const json = await response.json()

		return json.data || []
	} catch (error) {
		console.error('Failed to fetch trending gifs:', error)
		return []
	}
};

export function setLocalStorage(key, value) {
	try {
		localStorage.setItem(key, value)
	}
	catch (e) { e }
}

export function getLocalStorage(key) {
	try {
		return localStorage.getItem(key)
	}
	catch (e) { e }
}
