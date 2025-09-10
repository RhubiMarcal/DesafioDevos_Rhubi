import { useSelector } from 'react-redux'
import { RootReducer } from '../services/store'
import Aside from '../containers/Aside'
import Modal from '../containers/modal'

const Page = () => {
  const { active } = useSelector((state: RootReducer) => state.screen)
  return (
    <>
      <main>
        <Aside />
        <Modal screenActive={active} />
      </main>
    </>
  )
}

export default Page
