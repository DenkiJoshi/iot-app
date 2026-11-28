import { useState, useEffect } from 'react'
import './App.css'

const supabaseUrl = 'https://fdoyusvjcyqnonqtvtyr.supabase.co/rest/v1/sensor_data'
const supabaseKey = 'sb_publishable_yju1345ooBoXvrfXzsYglA_CiXvMr9S'

type SensorData = {
  id: number
  created_at: string
  lux: number
}

function App() {
  const [data, setData] = useState<SensorData[]>([])

  async function getData() {
    const response = await fetch(
      supabaseUrl + '?select=*&order=id.desc&limit=10',
      {
        headers: {
          apikey: supabaseKey
        }
      }
    )

    const json = await response.json()
    setData(json)
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div>
      <h1>光センサーモニター</h1>

      <button onClick={getData}>データ更新</button>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>日時</th>
            <th>照度（Lux）</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{new Date(item.created_at).toLocaleString()}</td>
              <td>{item.lux}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default App