
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom' 
import {Provider} from "react-redux"
import { store } from './redux/store.js'
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";

export const serverUrl = "https://realtime-chat-app-backend-8fc5.onrender.com"
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Provider store={store}>
    <ThemeProvider>
      <App />
      <Toaster />
    </ThemeProvider>
  </Provider>
</BrowserRouter>
)
