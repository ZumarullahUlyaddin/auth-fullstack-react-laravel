import { BrowserRouter, Route, Routes } from "react-router"
import { routes } from "./routes/routes"
import Page from "./components/page"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map(({ title, path, element: Element }, index) => (
          <Route key={index} path={path} element={<Page title={title}><Element /></Page>} />
        ))}
      </Routes>
    </BrowserRouter>
  )
}

export default App