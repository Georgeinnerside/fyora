import { useState } from "react";
import { data } from "@/components/data/data";
import type { Vendor, FilteredVendor } from "./types/types";
import Dashboard from "./components/Dashboard";
import Sidebar from "./components/Sidebar";

const Home = () => {
  const [vendors, setVendors] = useState<Vendor[]>(data);
  const [filters, setFilters] = useState<FilteredVendor>({
    postcode: "",
    registration_status: [],
    date_registered: { start: undefined, end: undefined },
    vendor_type: [],
    service_offering: [],
  });

  const updateFilter = <K extends keyof FilteredVendor>(
    key: K,
    value: FilteredVendor[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleFilter = () => {
    let filteredVendor = [...data];

    // postcode filter
    if (filters.postcode?.trim()) {
      filteredVendor = filteredVendor.filter(
        (v) => v.post_code === filters.postcode
      );
    }

    // registration status filter
    if (filters.registration_status?.length) {
      filteredVendor = filteredVendor.filter((v) =>
        filters.registration_status?.includes(v.status)
      );
    }

    // date range filter
    if (filters.date_registered?.start || filters.date_registered?.end) {
      filteredVendor = filteredVendor.filter((v) => {
        const [day, month, year] = v.signup_date.split("/").map(Number);
        const vendorDate = new Date(year, month - 1, day);

        const startOk =
          !filters.date_registered?.start ||
          vendorDate >= filters.date_registered.start;

        const endOk =
          !filters.date_registered?.end ||
          vendorDate <= filters.date_registered.end;

        return startOk && endOk;
      });
    }

    // service offering filter
    if (filters.service_offering?.length) {
      filteredVendor = filteredVendor.filter((v) =>
        filters.service_offering?.includes(v.service_offering)
      );
    }

    // vendor type filter
    if (filters.vendor_type?.length) {
      filteredVendor = filteredVendor.filter((v) =>
        filters.vendor_type?.includes(v.vendor_type)
      );
    }

    setVendors(filteredVendor);
  };

  //   reset button
  const handleReset = () => {
    setFilters({
      postcode: "",
      registration_status: [],
      date_registered: { start: undefined, end: undefined },
      vendor_type: [],
      service_offering: [],
    });
    setVendors(data);
  };

  return (
    <section className="w-full h-full flex flex-col md:flex-row p-2 md:p-3 gap-4 overflow-hidden">
      {/* Sidebar */}
      <div className="flex-shrink-0 w-full md:w-64 h-auto md:h-screen overflow-y-auto">
        <Sidebar
          updateFilter={updateFilter}
          filters={filters}
          onFilter={handleFilter}
          onReset={handleReset}
        />
      </div>

      {/* Dashboard */}
      <div className="flex-1 w-full h-full overflow-auto">
        <Dashboard data={vendors} onSearch={setVendors} />
      </div>
    </section>
  );
};

export default Home;
