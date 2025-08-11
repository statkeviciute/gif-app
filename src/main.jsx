import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './style/main.less'
import App from './App.jsx'

import { GifProvider } from './context/GifProvider.jsx'

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<GifProvider> 
			<App />
		</GifProvider>
	</StrictMode>,
)
