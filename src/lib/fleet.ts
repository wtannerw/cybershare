export type Cab = {
  id: string;
  name: string;
  city: string;
  status: "In service" | "Funding";
  utilization: string;
  price: number;
  pool: number;
  shares: number;
  image: string;
  note: string;
};

export const CABS: Cab[] = [
  {
    id: "cc-001",
    name: "Aureum 001",
    city: "Austin",
    status: "In service",
    utilization: "High",
    price: 45,
    pool: 3350,
    shares: 1000,
    image: "/fleet/gold.jpg",
    note: "Downtown core. Evening peak, seven days.",
  },
  {
    id: "cc-002",
    name: "Aureum 002",
    city: "Austin",
    status: "In service",
    utilization: "Medium",
    price: 48,
    pool: 2980,
    shares: 1000,
    image: "/fleet/white.jpg",
    note: "Airport corridor. Steady midday demand.",
  },
  {
    id: "cc-003",
    name: "Aureum 003",
    city: "Dallas",
    status: "Funding",
    utilization: "Projected",
    price: 42,
    pool: 3100,
    shares: 1000,
    image: "/fleet/aureum-003.jpg",
    note: "Uptown loop. Allocation opens before service.",
  },
];
