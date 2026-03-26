"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import DataTableToolbar from "@/components/DataTableToolbar";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Pencil, Trash2 } from "lucide-react";

const rolesData = [
  { role: "Driver", assignedUsers: 1, assignedPermissions: 0 },
  { role: "Maintainer", assignedUsers: 9, assignedPermissions: 10 },
  { role: "Tenant", assignedUsers: 16, assignedPermissions: 17 },
  { role: "Manager", assignedUsers: 5, assignedPermissions: 53 },
];

export default function RolesPage() {
  const [search, setSearch] = useState("");
  const filtered = rolesData.filter((r) =>
    r.role.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <PageHeader title="Role" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Role" }]} />
      <div className="bg-card rounded-xl p-6 card-elevated">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-foreground">Role List</h3>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <PlusCircle className="w-4 h-4 mr-2" /> Create Role
          </Button>
        </div>
        <DataTableToolbar searchValue={search} onSearchChange={setSearch} />
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="font-bold text-foreground">ROLE</TableHead>
              <TableHead className="font-bold text-foreground">ASSIGNED USERS</TableHead>
              <TableHead className="font-bold text-foreground">ASSIGNED PERMISSIONS</TableHead>
              <TableHead className="font-bold text-foreground">ACTION</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((role, i) => (
              <TableRow key={i}>
                <TableCell className="font-medium">{role.role}</TableCell>
                <TableCell>{role.assignedUsers}</TableCell>
                <TableCell>{role.assignedPermissions}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <button className="text-primary hover:text-primary/80"><Pencil className="w-4 h-4" /></button>
                    {role.role !== "Maintainer" && role.role !== "Tenant" && (
                      <button className="text-destructive hover:text-destructive/80"><Trash2 className="w-4 h-4" /></button>
                    )}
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
