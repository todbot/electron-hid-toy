import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button'
import Container from 'react-bootstrap/Container'
import Table from 'react-bootstrap/Table'

const hex = (n) => '0x' + (n ?? 0).toString(16).toUpperCase().padStart(4, '0')

export default function DeviceList() {
  const [devices, setDevices] = useState([])
  const [versions, setVersions] = useState({})

  const rescan = async () => {
    const devs = await window.hidToy.devices()
    devs.sort((a, b) => b.vendorId - a.vendorId || b.productId - a.productId)
    setDevices(devs)
  }

  useEffect(() => {
    window.hidToy.versions().then(setVersions)
    rescan()
  }, [])

  return (
    <Container fluid className="py-3">
      <h1>Electron HID Toy!</h1>
      <p>
        We are using Node.js {versions.node}, Chrome {versions.chrome},
        and Electron {versions.electron}.
      </p>

      <h4>
        HID Device List{' '}
        <Button size="sm" variant="outline-primary" onClick={rescan}>Rescan</Button>
      </h4>
      <p>(mouse & keyboards are visible to node-hid but can't be opened)</p>
      <Table bordered striped size="sm" responsive>
        <thead>
          <tr>
            <th>vendorId</th>
            <th>productId</th>
            <th>usagePage</th>
            <th>usage</th>
            <th>manufacturer</th>
            <th>product</th>
            <th>serialNumber</th>
            <th>path</th>
          </tr>
        </thead>
        <tbody>
          {devices.map((dev, index) => (
            <tr key={index}>
              <td>{hex(dev.vendorId)}</td>
              <td>{hex(dev.productId)}</td>
              <td>{hex(dev.usagePage)}</td>
              <td>{hex(dev.usage)}</td>
              <td>{dev.manufacturer}</td>
              <td>{dev.product}</td>
              <td>{dev.serialNumber}</td>
              <td>{dev.path}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <h4>HID Device List (JSON)</h4>
      <pre>{JSON.stringify(devices, null, '  ')}</pre>
    </Container>
  )
}
