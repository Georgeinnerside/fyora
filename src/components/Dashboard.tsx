import { useState } from "react";
import Subnavbar from "./Subnavbar";
import TableDisplay from "./TableDisplay";
import { data as mock } from "@/components/data/data";
import type { dataProps } from "@/types/types";

type DashboardProps = {
  data: dataProps[];
  onSearch: (results: dataProps[]) => void;
};

const Dashboard = ({ data }: DashboardProps) => {
  const [vendors, setVendors] = useState<dataProps[]>(mock);
  return (
    <section className="flex-1 overflow-auto py-1 px-2">
      <Subnavbar data={data} onSearch={setVendors} />
      <TableDisplay data={vendors} />
    </section>
  );
};

export default Dashboard;
