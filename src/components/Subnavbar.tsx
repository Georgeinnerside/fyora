import { useState } from "react";
import type { dataProps } from "@/types/types";
import { SearchIcon } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Card, CardContent } from "@/components/ui/card";

type SearchDataProps = {
  data: dataProps[];
  onSearch: (results: dataProps[]) => void;
};

const Subnavbar = ({ data, onSearch }: SearchDataProps) => {
  const [search, setSearch] = useState("");

  // search input logic
  const handleSearch = () => {
    if (!search.trim()) return;
    const filteredData = data.filter((item) =>
      Object.values(item).some((value) =>
        value.toString().toLowerCase().includes(search.toLowerCase())
      )
    );
    onSearch(filteredData);
  };

  return (
    <div className="bg-white w-full">
      <div className="px-4 py-2 md:px-6">
        <h1 className="text-2xl font-semibold">Waitlist</h1>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 px-4 md:px-6 py-3">
        {/* Cards Section */}
        <div className="flex gap-4 overflow-x-auto md:overflow-x-visible">
          <Card className="min-w-[150px] p-0 bg-gray-400 flex-shrink-0">
            <CardContent className="p-2 text-center text-sm md:text-base">
              Service Providers
            </CardContent>
          </Card>
          <Card className="min-w-[150px] p-1 flex-shrink-0">
            <CardContent className="p-0 text-center text-sm md:text-base">
              Customers
            </CardContent>
          </Card>
        </div>

        {/* Search Section */}
        <div className="flex items-center border rounded-md overflow-hidden w-full max-w-xs md:w-60">
          <Input
            id="search"
            type="text"
            placeholder="Search user"
            required
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-[0.7] border-0 focus:ring-0 px-2 py-1"
          />
          <div className="flex-[0.3] flex items-center justify-center bg-neutral-100">
            <Button onClick={handleSearch} variant="secondary" className="cursor-pointer p-1">
              <SearchIcon className="w-4 h-4 " />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subnavbar;
