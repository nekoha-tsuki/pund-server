import ControlPanel from './ControlPanel'

function App() {
  return (
    <div style={{ padding: '40px', fontFamily: 'system-ui, sans-serif' }}>
      <h1>IoT Device Manager</h1>
      <p>Send RESTful commands to your hardware.</p>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '30px' }}>
        {/* You can mount multiple control panels for different devices easily */}
        <ControlPanel deviceId="living-room-motor" />
        <ControlPanel deviceId="kitchen-camera" />
      </div>
    </div>
  )
}

export default App;