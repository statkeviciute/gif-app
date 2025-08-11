import { useGifs } from '../context/GifProvider'
import GifItem from './GifItem'

const GifGrid = () => {
  const { gifs } = useGifs()

  return (
	<div className="gif-grid">
	  	{gifs.map((gif, i) => (
			<GifItem key={i} gif={gif} index={i} />
		))}
	</div>
  )
}

export default GifGrid