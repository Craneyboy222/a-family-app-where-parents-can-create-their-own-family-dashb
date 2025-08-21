import { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css';
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import store from '../redux/store';

function MyApp({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Remove server-side injected styles on hydration
    const jssStyles = document.querySelector('#jss-server-side');
    if (jssStyles) {
      jssStyles.parentElement.removeChild(jssStyles);
    }
  }, []);

  return (
    <Provider store={store}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Family Management App</title>
      </Head>
      <Component {...pageProps} />
    </Provider>
  );
}

export default MyApp;