//import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import './app/index.css';
import App from './app/App';

/* createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
) */

async function headerLoader({
  request,
}: any) {
  // Standard Headers methods are available
  const userAgent = request.headers.get("User-Agent");
  const hasCookies = request.headers.has("Cookie");

  console.log("User-Agent:", userAgent);
  console.log("Has Cookies:", hasCookies);
  for (const [key, value] of Object.entries(request.headers)) {
    console.log(`${key}: ${value}`);
}
}

const router = createBrowserRouter([
  {
    path: '*',
    element: <App />,
    loader: headerLoader,
  },
]);

createRoot(document.getElementById('root')!).render(
    <RouterProvider router={router} />,
);
