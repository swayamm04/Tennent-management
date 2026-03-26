"use client";

import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreHorizontal, UserCircle } from "lucide-react";

const maintainers = [
  { name: "Jay Patel", email: "a11@gmail.com", phone: "1284541528", type: "Electrician", createdDate: "Feb 25, 2025", properties: ["987 Cantebury Drive", "3321 Nutters Barn Lane"] },
  { name: "Brandi D Higham", email: "brandi@teleworm.us", phone: "+1 (319) 313-2081", type: "Elevator Technician", createdDate: "Jul 19, 2023", properties: ["987 Cantebury Drive"] },
  { name: "Thomas M Hart", email: "thomas@teleworm.us", phone: "+1 (319) 313-2081", type: "Painter", createdDate: "Jul 19, 2023", properties: ["Oceanview Retreat"] },
  { name: "Fred R Burns", email: "fredrburns@armyspy.com", phone: "+1 (319) 313-2081", type: "Plumber", createdDate: "Jul 19, 2023", properties: ["1949 Tennessee Avenue"] },
];

export default function MaintainersPage() {
  return (
    <DashboardLayout>
      <PageHeader title="Maintainer" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Maintainer" }]} />
      <div className="bg-card rounded-xl p-6 card-elevated">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-foreground">Maintainer List</h3>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <PlusCircle className="w-4 h-4 mr-2" /> Create Maintainer
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {maintainers.map((m, i) => (
            <div key={i} className="bg-background border border-border rounded-xl p-5 relative">
              <button className="absolute top-3 right-3 text-muted-foreground hover:text-foreground">
                <MoreHorizontal className="w-5 h-5" />
              </button>
              <div className="flex justify-center mb-3">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                  <UserCircle className="w-12 h-12 text-muted-foreground" />
                </div>
              </div>
              <h4 className="font-semibold text-foreground text-center">{m.name}</h4>
              <p className="text-xs text-primary text-center mb-4">{m.email}</p>

              <div className="grid grid-cols-2 gap-y-3 text-xs mb-4">
                <div>
                  <span className="text-muted-foreground">Phone :</span>
                  <p className="text-primary font-medium">{m.phone}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Type :</span>
                  <p className="text-foreground font-medium">{m.type}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">Created Date :</span>
                  <p className="text-foreground font-medium">{m.createdDate}</p>
                </div>
              </div>

              <div className="text-xs">
                <span className="text-muted-foreground font-medium">Property :</span>
                <ul className="list-disc ml-4 mt-1 space-y-0.5">
                  {m.properties.map((p, j) => (
                    <li key={j} className="text-foreground">{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
