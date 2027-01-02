interface Driver {
  id: number
  name: string
  vehicle: string
}

const drivers: Driver[] = [
  { id: 1, name: "Musa", vehicle: "Truck A" },
  { id: 2, name: "Chidi", vehicle: "Van B" },
]

interface DriverCardProps {
    driver: Driver
}

function DriverCard({ driver }: DriverCardProps) {
  return (
    <div className="border p-3 rounded">
      <h3>{driver.name}</h3>
      <p>Vehicle: {driver.vehicle}</p>
    </div>
  )
}

export default function DebugLab1() {
  return (
    <section>
      <h2>Drivers on Duty</h2>
      <ul>
        {drivers.map((driver) => (
          <li key={driver.id}><DriverCard driver={driver} /></li>
        ))}
      </ul>
    </section>
  )
}