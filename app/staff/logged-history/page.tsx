"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import DataTableToolbar from "@/components/DataTableToolbar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2 } from "lucide-react";

const logData = [
  { user: "Owner", email: "owner@gmail.com", loginDate: "Feb 2, 2026", ip: "2405:201:202e:b093:e42b:525f:ed4:1e0f", city: "Surat", state: "Gujarat", country: "India", system: "Linux" },
  { user: "Owner", email: "owner@gmail.com", loginDate: "Feb 2, 2026", ip: "2405:201:202e:b093:e42b:525f:ed4:1e0f", city: "Surat", state: "Gujarat", country: "India", system: "Linux" },
  { user: "Owner", email: "owner@gmail.com", loginDate: "Feb 2, 2026", ip: "39.43.143.13", city: "Islamabad", state: "Islamabad", country: "Pakistan", system: "Windows" },
  { user: "Owner", email: "owner@gmail.com", loginDate: "Feb 2, 2026", ip: "2405:201:202e:b093:e42b:525f:ed4:1e0f", city: "Surat", state: "Gujarat", country: "India", system: "Linux" },
  { user: "Owner", email: "owner@gmail.com", loginDate: "Feb 2, 2026", ip: "2401:4900:1c1b:1e9b:442d:bf3b:f469:da84", city: "Jaipur", state: "Rajasthan", country: "India", system: "OS X" },
  { user: "Owner", email: "owner@gmail.com", loginDate: "Feb 2, 2026", ip: "2401:4900:1c1b:1e9b:442d:bf3b:f469:da84", city: "Jaipur", state: "Rajasthan", country: "India", system: "OS X" },
  { user: "Owner", email: "owner@gmail.com", loginDate: "Feb 2, 2026", ip: "103.232.101.254", city: "Nawabganj", state: "Rajshahi Division", country: "Bangladesh", system: "Windows" },
  { user: "Owner", email: "owner@gmail.com", loginDate: "Feb 2, 2026", ip: "94.203.248.51", city: "Dubai", state: "Dubai", country: "United Arab Emirates", system: "Windows" },
];

export default function LoggedHistoryPage() {
  const [search, setSearch] = useState("");
  const filtered = logData.filter((l) =>
    Object.values(l).some((v) => v.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <DashboardLayout>
      <PageHeader title="Logged History" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Logged History" }]} />
      <div className="bg-card rounded-xl p-6 card-elevated">
        <h3 className="text-lg font-bold text-foreground mb-6">Logged History List</h3>
        <DataTableToolbar searchValue={search} onSearchChange={setSearch} />
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="font-bold text-foreground">USER</TableHead>
                <TableHead className="font-bold text-foreground">EMAIL</TableHead>
                <TableHead className="font-bold text-foreground">LOGIN DATE</TableHead>
                <TableHead className="font-bold text-foreground">SYSTEM IP</TableHead>
                <TableHead className="font-bold text-foreground">CITY</TableHead>
                <TableHead className="font-bold text-foreground">STATE</TableHead>
                <TableHead className="font-bold text-foreground">COUNTRY</TableHead>
                <TableHead className="font-bold text-foreground">SYSTEM</TableHead>
                <TableHead className="font-bold text-foreground">ACTION</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((log, i) => (
                <TableRow key={i}>
                  <TableCell>{log.user}</TableCell>
                  <TableCell>{log.email}</TableCell>
                  <TableCell>{log.loginDate}</TableCell>
                  <TableCell className="text-xs">{log.ip}</TableCell>
                  <TableCell>{log.city}</TableCell>
                  <TableCell>{log.state}</TableCell>
                  <TableCell>{log.country}</TableCell>
                  <TableCell>{log.system}</TableCell>
                  <TableCell>
                    <button className="text-destructive hover:text-destructive/80"><Trash2 className="w-4 h-4" /></button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </DashboardLayout>
  );
}
