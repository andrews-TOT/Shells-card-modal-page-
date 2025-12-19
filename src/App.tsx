import Card from './components/card'
import Modal from './components/modal'
import Page from './components/page'
import './App.css'

function App() {

  return (
    <>
      <Page title="Welcome to My React App" subtitle="This is a sample application">
        <Card
          title="Sample Card"
          subtitle="This is a subtitle"
          actions={<button className="text-blue-500">Action</button>}
        >
          <p>This is the content of the card.</p>
        </Card>

        <Modal
          isOpen={true}
          onClose={() => console.log('Modal closed')}
          title="Sample Modal"
          size="md"
        >
          <p>This is the content of the modal.</p>
        </Modal>
      </Page>
    </>
  )
}

export default App
