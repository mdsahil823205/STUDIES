
import A from './components/A'
import B from './components/B'
import { UseMyContexts } from './context/DataContext'

const App = () => {
  const { count } = UseMyContexts()
  console.log(count)
  return (
    <div>
      <h1>{count}</h1>
      <A />
      <B />
    </div>
  )
}

export default App