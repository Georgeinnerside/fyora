import { useState } from "react";
import type { dataProps } from "@/types/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Pencil, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "react-hot-toast";

type TableDataProps = {
  data: dataProps[];
};

const TableDisplay = ({ data }: TableDataProps) => {
  const [current, setCurrent] = useState(1);
  const rowsPerPage = 10;

  const totalPages = Math.ceil(data.length / rowsPerPage);
  const lastRowIndex = current * rowsPerPage;
  const firstRowPage = lastRowIndex - rowsPerPage;
  const currentRowPerPage = data.slice(firstRowPage, lastRowIndex);

  // Modal state
  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<dataProps | null>(null);
  const [editedRow, setEditedRow] = useState<Partial<dataProps>>({});

  // edit inputs
  const handleEditClick = (row: dataProps) => {
    setSelectedRow(row);
    setEditedRow(row); 
    setOpen(true);
  };

  // save input
  const handleSave = () => {
    console.log("Updated row:", editedRow);
    setOpen(false);
    toast.success("Changes saved successfully!");
  };

  // pagination chevron
  const previous = () => setCurrent((prev) => prev - 1);
  const next = () => setCurrent((prev) => prev + 1);

  return (
    <div className="w-full border border-gray-500 rounded-md overflow-x-auto">
      <Table className="p-2 min-w-[600px] w-full border-collapse">
        <TableHeader className="p-2">
          <TableRow>
            <TableHead>
              <Checkbox />
            </TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone Number</TableHead>
            <TableHead>Post Code</TableHead>
            <TableHead>Vendor Type</TableHead>
            <TableHead>Service Offering</TableHead>
            <TableHead>Sign up date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentRowPerPage.map((row, idx) => (
            <TableRow
              key={row.id}
              className={`${idx % 2 === 0 ? "bg-[#f4f7f9]" : "bg-[#ffffff]"}`}
            >
              <TableCell>
                <Checkbox />
              </TableCell>
              <TableCell className="font-medium">{row.email}</TableCell>
              <TableCell>{row.phone}</TableCell>
              <TableCell>{row.post_code}</TableCell>
              <TableCell>{row.vendor_type}</TableCell>
              <TableCell>{row.service_offering}</TableCell>
              <TableCell>{row.signup_date}</TableCell>
              <TableCell>{row.status}</TableCell>
              <TableCell className="text-center">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleEditClick(row)}
                  className="cursor-pointer"
                >
                  <Pencil className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Pagination */}
      <div className="flex items-center gap-2 p-4">
        <Button
          onClick={previous}
          disabled={current === 1}
          variant="secondary"
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          <ChevronLeft />
        </Button>
        {Array.from({ length: totalPages }, (_, idx) => {
          const page = idx + 1;
          return (
            <button
              key={page}
              className={`px-3 py-1 border rounded ${
                current === page ? "border-blue-500 text-gray-700" : ""
              }`}
              onClick={() => setCurrent(page)}
            >
              {page}
            </button>
          );
        })}
        <Button
          onClick={next}
          disabled={current === totalPages}
          variant="secondary"
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          <ChevronRight />
        </Button>
      </div>

      {/* Edit Modal */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Vendor</DialogTitle>
          </DialogHeader>
          {selectedRow && (
            <div className="space-y-3">
              <Input
                value={editedRow.email || ""}
                onChange={(e) =>
                  setEditedRow({ ...editedRow, email: e.target.value })
                }
                placeholder="Email"
              />
              <Input
                value={editedRow.phone || ""}
                onChange={(e) =>
                  setEditedRow({ ...editedRow, phone: e.target.value })
                }
                placeholder="Phone"
              />
              <Input
                value={editedRow.vendor_type || ""}
                onChange={(e) =>
                  setEditedRow({ ...editedRow, vendor_type: e.target.value })
                }
                placeholder="Vendor Type"
              />
              <Input
                value={editedRow.status || ""}
                onChange={(e) =>
                  setEditedRow({ ...editedRow, status: e.target.value })
                }
                placeholder="Status"
              />
            </div>
          )}
          <DialogFooter>
            <Button onClick={() => setOpen(false)} variant="secondary">
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TableDisplay;
