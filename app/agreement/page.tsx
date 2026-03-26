"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import DataTableToolbar from "@/components/DataTableToolbar";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Pencil, Trash2, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const agreements = [
  { id: "#AGR-0005", property: "987 Cantebury Drive", unit: "Unit 1", date: "Mar 20, 2026", status: "Draft", attachment: "-" },
  { id: "#AGR-0004", property: "1949 Tennessee Avenue", unit: "Unit 2", date: "Feb 1, 2026", status: "Active", attachment: "-" },
  { id: "#AGR-0003", property: "ROYDON 39 Harehills Lane", unit: "Unit 1", date: "Aug 18, 2025", status: "Confirmed", attachment: "-" },
  { id: "#AGR-0002", property: "Mill House", unit: "Chancellor Eaton", date: "Aug 22, 2025", status: "Draft", attachment: "-" },
  { id: "#AGR-0001", property: "1949 Tennessee Avenue", unit: "Unit 1", date: "Aug 16, 2025", status: "Pending", attachment: "-" },
];

const statusColors: Record<string, string> = {
  Draft: "bg-muted text-muted-foreground",
  Active: "bg-green-100 text-green-700",
  Confirmed: "bg-primary/10 text-primary",
  Pending: "bg-orange-100 text-orange-700",
};

export default function AgreementPage() {
  const [search, setSearch] = useState("");
  const filtered = agreements.filter((a) =>
    Object.values(a).some((v) => v.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <DashboardLayout>
      <PageHeader title="Agreement" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Agreement" }]} />
      <div className="bg-card rounded-xl p-6 card-elevated">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-foreground">Agreement List</h3>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <PlusCircle className="w-4 h-4 mr-2" /> Create Agreement
          </Button>
        </div>
        <DataTableToolbar searchValue={search} onSearchChange={setSearch} />
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-bold text-foreground">AGREEMENT</TableHead>
              <TableHead className="font-bold text-foreground">PROPERTY</TableHead>
              <TableHead className="font-bold text-foreground">UNIT</TableHead>
              <TableHead className="font-bold text-foreground">DATE</TableHead>
              <TableHead className="font-bold text-foreground">STATUS</TableHead>
              <TableHead className="font-bold text-foreground">ATTACHMENT</TableHead>
              <TableHead className="font-bold text-foreground">ACTION</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((a, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{a.id}</TableCell>
                <TableCell>{a.property}</TableCell>
                <TableCell>{a.unit}</TableCell>
                <TableCell>{a.date}</TableCell>
                <TableCell>
                  <Badge className={`${statusColors[a.status]} border-0 text-xs font-medium`}>
                    {a.status}
                  </Badge>
                </TableCell>
                <TableCell>{a.attachment}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <button className="text-primary hover:text-primary/80"><Eye className="w-4 h-4" /></button>
                    <button className="text-primary hover:text-primary/80"><Pencil className="w-4 h-4" /></button>
                    <button className="text-destructive hover:text-destructive/80"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="mt-4 text-sm text-muted-foreground">
          Showing 1 to {filtered.length} of {filtered.length} entries
        </div>
      </div>
    </DashboardLayout>
  );
}
