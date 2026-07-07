import { Suspense } from 'react';
import './assets/css/index.less';
import { useRoutes } from 'react-router-dom';
import router from './router';
import AppHeader from './components/app-header';
import AppFooter from './components/app-footer';

function App() {
  return (
    <>
      <div className="App">
        <AppHeader />
        <Suspense fallback={<div>loading...</div>}>
          {useRoutes(router)}
        </Suspense>
        <AppFooter />
      </div>
    </>
  );
}

export default App;
