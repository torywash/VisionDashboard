import { boardClient } from './data/boardClient'
import { BoardPage } from './pages/BoardPage'

export default function App() {
  return <BoardPage client={boardClient} />
}
