"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface DataTableToolbarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
}

const DataTableToolbar = ({ searchValue, onSearchChange }: DataTableToolbarProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
      <div className="flex gap-2">
        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
          Excel
        </Button>
        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
          PDF
        </Button>
        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
          Copy
        </Button>
        <Button size="sm" variant="outline" className="border-primary text-primary">
          Column visibility ▾
        </Button>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Search:</span>
        <Input
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-48 h-9"
        />
      </div>
    </div>
  );
};

export default DataTableToolbar;
