import { useEffect, useState } from 'react'
import type { Participant } from '@quitei/shared'

function isParticipant(value: unknown): value is Participant {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'name' in value &&
    typeof value.name === 'string'
  )
}

function isParticipantList(value: unknown): value is Participant[] {
  return Array.isArray(value) && value.every(isParticipant)
}

function App() {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchParticipants = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch('/api/participants')
        if (!response.ok) {
          throw new Error(`o servidor respondeu com status ${response.status}`)
        }
        const data: unknown = await response.json()
        if (!isParticipantList(data)) {
          throw new Error('Resposta inesperada do servidor')
        }
        setParticipants(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro desconhecido')
      } finally {
        setLoading(false)
      }
    }

    fetchParticipants()
  }, [])

  if (loading) {
    return <div>Carregando...</div>
  }

  if (error) {
    return <div>Erro ao buscar participantes: {error}</div>
  }

  return (
    <>
      <h1>Participantes</h1>
      {participants.length === 0 ? (
        <p>Nenhum participante.</p>
      ) : (
        <ul>
          {participants.map((p) => (
            <li key={p.id}>{p.name}</li>
          ))}
        </ul>
      )}
    </>
  )
}

export default App
