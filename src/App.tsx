interface GreetingCardProps {
  name: string,
  role: string,
  status: string
}

function GreetingCard({name, role, status}: GreetingCardProps) {
  return (
    <section className="border rounded-lg p-4 space-y-1 max-w-sm">
      <h2 className="text-lg font-semibold">Greeting Card</h2>
      <p>Hello, {name}!</p>
      <p>Role: {role}</p>
      <p>Status: {status}</p>
    </section>
  )
}

function App() {
  return (
    <main className="p-6 space-y-4">
      <h1>Team Directory</h1>
      <GreetingCard name="Godwin" role="Student Developer" status="Building" />
      <GreetingCard name="Ruth" role="Product Designer" status="Offline" />
    </main>
  )
}

export default App
