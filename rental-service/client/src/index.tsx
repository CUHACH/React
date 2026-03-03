import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './components/app/app'
import { Provider } from 'react-redux'
import { store } from './store'
import { checkAuthAction, fetchOffersAction } from './store/api-action'
import { ErrorMessage } from './components/error-message/error-message'

store.dispatch(checkAuthAction());
store.dispatch(fetchOffersAction());

const root = createRoot(document.getElementById('root') as HTMLElement)

root.render(
  <StrictMode>
    <Provider store={store}>
      <ErrorMessage />
      <App/>
    </Provider>
  </StrictMode>,
)
