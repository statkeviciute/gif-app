import Button from './styleComponents/Button'
import GifGrid from './components/GifGrid'
import { useGifs } from './context/GifProvider'
import { useEffect } from 'react'

function App() {

	const { loadGifs } = useGifs()

	useEffect(() => {
		const loadOnSpacebar = (event) => {
			if (event.code === 'Space') {
				loadGifs()
			}
		}

		window.addEventListener('keydown', loadOnSpacebar)

		return () => {
			window.removeEventListener('keydown', loadOnSpacebar)
		}
	}, [])

	return (
		<div className="gif-layout">
			<h1>Giphy</h1>
			<GifGrid />
			<Button variant="primary" size="md" onClick={() => loadGifs()}>
				<img src="/icons/icon-refresh.svg" alt="Refresh" />
				<span>Hit here to refresh gifs or press space</span>
			</Button>
		</div>
	)
}

export default App
