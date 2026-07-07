import ReactDOM from 'react-dom/client'
import App from './App'

// 初始化样式和我们自定义的样式
import 'normalize.css'
import './assets/css/index.less'

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)

root.render(<App />)
