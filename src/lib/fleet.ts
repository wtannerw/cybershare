export type Cab = {
  id: string;
  name: string;
  city: string;
  status: "In service" | "Funding";
  utilization: string;
  price: number;
  gross: number;
  care: number;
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
    gross: 6500,
    care: 1200,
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
    gross: 5800,
    care: 1080,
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
    gross: 6000,
    care: 1100,
    pool: 3100,
    shares: 1000,
    image: "/fleet/home.jpg",
    note: "Uptown loop. Allocation opens before service.",
  },
];
