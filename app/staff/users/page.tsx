"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import DataTableToolbar from "@/components/DataTableToolbar";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Pencil, Trash2, UserCircle } from "lucide-react";

const usersData = [
  { name: "Vicent Ssemugenyi", email: "annexuniverse@gmail.com", phone: "0758966332", role: "Driver" },
  { name: "Scott Fisher", email: "fisher@example.com", phone: "+1 (244) 894-8591", role: "Manager" },
  { name: "Margie Sullivan", email: "margie.sullivan@example.com", phone: "+1 (861) 623-4643", role: "Manager" },
  { name: "Jackie Gonzalez", email: "gonzalez@example.com", phone: "+1 (861) 623-4643", role: "Manager" },
  { name: "Supervisor", email: "supervisor@gmail.com", phone: "+1 (861) 623-4643", role: "Manager" },
  { name: "Julian King", email: "julian.king@example.com", phone: "-", role: "Admin" },
  { name: "Manager", email: "manager@gmail.com", phone: "-", role: "Manager" },
];

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const filtered = usersData.filter((u) =>
    Object.values(u).some((v) => v.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <DashboardLayout>
      <PageHeader title="Users" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Users" }]} />
      <div className="bg-card rounded-xl p-6 card-elevated">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-foreground">User List</h3>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <PlusCircle className="w-4 h-4 mr-2" /> Create User
          </Button>
        </div>
        <DataTableToolbar searchValue={search} onSearchChange={setSearch} />
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-bold text-foreground">USER</TableHead>
              <TableHead className="font-bold text-foreground">EMAIL</TableHead>
              <TableHead className="font-bold text-foreground">PHONE NUMBER</TableHead>
              <TableHead className="font-bold text-foreground">ASSIGN ROLE</TableHead>
              <TableHead className="font-bold text-foreground">ACTION</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((user, i) => (
              <TableRow key={i}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <UserCircle className="w-6 h-6 text-muted-foreground" />
                    </div>
                    {user.name}
                  </div>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.phone}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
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
