import { useGifs } from '../context/GifProvider'
import Button from '../styleComponents/Button';

const GifItem = ({ gif, index }) => {

	const { loading, toggleGifLock, lockedGifs } = useGifs()

	const date = gif?.import_datetime ? new Date(gif.import_datetime) : null;

	return (
		<div className="gif-item">
			<div className="gif-image-wrapper">
				{ lockedGifs[index]
					? <>
						<img className="gif-image" src={gif?.images.downsized_medium.url} alt={gif?.title} />
						<Button variant="secondary" size="sm" className="btn-gif-lock" onClick={() => toggleGifLock(gif, index)}>
							<img src='icons/icon-locked.svg' alt="Locked" />
						</Button>
					</>
					: loading 
						? <img src="/placeholder-image.png" className="placeholder-image" alt="Palecholder image" />
						: <>
							<img className="gif-image" src={gif?.images.downsized_medium.url} alt={gif?.title} />
							<Button variant="secondary" size="sm" className="btn-gif-lock" onClick={() => toggleGifLock(gif, index)}>
								<img src="icons/icon-unlocked.svg" alt="Unlocked" />
							</Button>
						</>
				}
			</div>
			{ loading
				? <div className="gif-item-space-holder"></div>
				: <>
					{ date && <div className="gif-date">{date.toISOString().slice(0, 10)}</div> }
					{ gif?.title && <div className="gif-title">{gif.title}</div> }
				</>
			}
		</div>
	)
}

export default GifItem;
