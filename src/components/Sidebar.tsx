import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "./ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar1Icon, Menu, X } from "lucide-react";
import type { FilteredVendor } from "@/types/types";

type SidebarFilterProps = {
  filters: FilteredVendor;
  updateFilter: <K extends keyof FilteredVendor>(
    key: K,
    value: FilteredVendor[K]
  ) => void;
  onFilter: () => void;
  onReset: () => void;
};

const Sidebar = ({
  filters,
  updateFilter,
  onFilter,
  onReset,
}: SidebarFilterProps) => {
  const [openStart, setOpenStart] = useState(false);
  const [openEnd, setOpenEnd] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Helper to toggle array filters
  const toggleFilter = (key: keyof FilteredVendor, value: string) => {
    const arr = (filters[key] as string[]) || [];
    const newArr = arr.includes(value)
      ? arr.filter((v) => v !== value)
      : [...arr, value];
    updateFilter(key, newArr as any);
  };

  return (
    <>
      {/* Mobile Hamburger */}
      <div className="md:hidden p-3 flex justify-between items-center bg-[#f4f7f9]">
        <h1 className="text-blue-400 font-semibold">Filters</h1>
        <button onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-[#f4f7f9] p-5 gap-4
          transform md:translate-x-0 transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"} 
          md:relative md:flex md:flex-col w-64 z-50
        `}
      >
        <div className="flex-1 overflow-y-auto space-y-4">
          <div>
            <h1 className="text-blue-400 text-xs text-center font-semibold pb-4 md:hidden">
              Admin Panel
            </h1>
            <p className="bg-[#d3d8dd] text-xs text-center font-bold p-2 rounded-md">
              User Management
            </p>
          </div>

          {/* Postcode */}
          <div className="flex flex-col p-3">
            <Label htmlFor="postcode" className="text-xs font-bold">
              Postcode
            </Label>
            <Input
              id="postcode"
              type="text"
              placeholder="Postcode"
              value={filters.postcode || ""}
              onChange={(e) => updateFilter("postcode", e.target.value)}
              className="w-24 focus:ring-0 mt-1"
            />
          </div>

          {/* Registration Status */}
          <div className="flex flex-col p-3">
            <p className="text-xs font-bold mb-2">Registration Status</p>
            {["onboarded", "rejected"].map((status) => (
              <div key={status} className="flex items-center gap-2 mb-1">
                <Checkbox
                  checked={
                    filters.registration_status?.includes(status) ?? false
                  }
                  onCheckedChange={() =>
                    toggleFilter("registration_status", status)
                  }
                />
                <Label htmlFor={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Label>
              </div>
            ))}
          </div>

          {/* Date Registered */}
          <div className="flex flex-col p-3">
            <p className="text-xs font-bold mb-2">Date Registered</p>
            <div className="flex gap-2 flex-wrap">
              {(["start", "end"] as const).map((type) => (
                <Popover
                  key={type}
                  open={type === "start" ? openStart : openEnd}
                  onOpenChange={(open) =>
                    type === "start" ? setOpenStart(open) : setOpenEnd(open)
                  }
                >
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="w-24 h-8 justify-between text-xs relative"
                    >
                      <span className="absolute -top-2 left-2 bg-white px-1 text-[10px] font-semibold text-blue-600">
                        {type === "start" ? "Start" : "End"}
                      </span>
                      {filters.date_registered?.[type]
                        ? new Date(
                            filters.date_registered[type]
                          ).toLocaleDateString()
                        : ""}
                      <Calendar1Icon className="h-4 w-4" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="center">
                    <Calendar
                      mode="single"
                      selected={filters.date_registered?.[type]}
                      onSelect={(date) => {
                        updateFilter("date_registered", {
                          ...filters.date_registered,
                          [type]: date ?? undefined,
                        });
                        type === "start"
                          ? setOpenStart(false)
                          : setOpenEnd(false);
                      }}
                    />
                  </PopoverContent>
                </Popover>
              ))}
            </div>
          </div>

          {/* Vendor Type */}
          <div className="flex flex-col p-3">
            <p className="text-xs font-bold mb-2">Vendor Type</p>
            {["independent", "company"].map((type) => (
              <div key={type} className="flex items-center gap-2 mb-1">
                <Checkbox
                  checked={filters.vendor_type?.includes(type) ?? false}
                  onCheckedChange={() => toggleFilter("vendor_type", type)}
                />
                <Label htmlFor={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </Label>
              </div>
            ))}
          </div>

          {/* Service Offering */}
          <div className="flex flex-col p-3">
            <p className="text-xs font-bold mb-2">Service Offering</p>
            {["house keeping", "window cleaning", "car varlet"].map(
              (service) => (
                <div key={service} className="flex items-center gap-2 mb-1">
                  <Checkbox
                    checked={
                      filters.service_offering?.includes(service) ?? false
                    }
                    onCheckedChange={() =>
                      toggleFilter("service_offering", service)
                    }
                  />
                  <Label htmlFor={service}>{service}</Label>
                </div>
              )
            )}
          </div>
        </div>

        {/* Filter & Reset Buttons */}
        <div className="flex gap-2 md:mb-16">
          <Button
            onClick={onFilter}
            className="bg-[#3688f3] flex-1 cursor-pointer"
          >
            Filter
          </Button>
          <Button onClick={onReset} variant="outline" className="flex-1">
            Reset
          </Button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black opacity-30 z-40 "
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
