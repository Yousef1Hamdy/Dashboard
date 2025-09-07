
import AsideBar from './AsideBar'
import Header from './Header'
import Content from './Content'
import logo from "./assets/react.svg"

export default function App() {
  return (
    <main>
      <AsideBar/>
      <Header logo={logo}/>
      <Content />
    </main>
  )
}
