"use client";

import DashboardLayout from "@/components/DashboardLayout";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreHorizontal, UserCircle } from "lucide-react";

const tenants = [
  { name: "Chester Barrett", email: "gedesom@mailinator.com", address: "Veritatis quibusdam", phone: "+1 (186) 271-9639", familyMembers: 64, property: "987 Cantebury Drive", unit: "Unit 1", leaseStart: "Aug 26, 2013", leaseEnd: "May 27, 2021" },
  { name: "Abood Mahmood", email: "abood2017@gmail.com", address: "456 Ocean Avenue, Miami, FL 12345", phone: "+1 (319) 313-2081", familyMembers: 5, property: "987 Cantebury Drive", unit: "-", leaseStart: "Jul 1, 2023", leaseEnd: "Jul 31, 2023" },
  { name: "Mikayla Fry", email: "jucibuz@mailinator.com", address: "456 Ocean Avenue, Miami, FL 12345", phone: "+1 (319) 313-2081", familyMembers: 2, property: "987 Cantebury Drive", unit: "Unit 2", leaseStart: "Jul 1, 2023", leaseEnd: "Jul 31, 2023" },
  { name: "Hayk Avdishyan", email: "h.avdishyan@gmail.com", address: "456 Ocean Avenue, Miami, FL 12345", phone: "+1 (319) 313-2081", familyMembers: 5, property: "987 Cantebury Drive", unit: "-", leaseStart: "Jul 1, 2023", leaseEnd: "Jul 31, 2023" },
];

export default function TenantsPage() {
  return (
    <DashboardLayout>
      <PageHeader title="Tenant" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Tenant" }]} />
      <div className="bg-card rounded-xl p-6 card-elevated">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-foreground">Tenant List</h3>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <PlusCircle className="w-4 h-4 mr-2" /> Create Tenant
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {tenants.map((t, i) => (
            <div key={i} className="bg-background border border-border rounded-xl p-5 relative">
              <button className="absolute top-3 right-3 text-muted-foreground hover:text-foreground">
                <MoreHorizontal className="w-5 h-5" />
              </button>
              <div className="flex justify-center mb-3">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                  <UserCircle className="w-12 h-12 text-muted-foreground" />
                </div>
              </div>
              <h4 className="font-semibold text-foreground text-center">{t.name}</h4>
              <p className="text-xs text-primary text-center mb-1">{t.email}</p>
              <p className="text-xs text-muted-foreground text-center mb-4">{t.address}</p>

              <div className="grid grid-cols-2 gap-y-3 text-xs">
                <div>
                  <span className="text-muted-foreground">Phone :</span>
                  <p className="text-primary font-medium">{t.phone}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Family Member :</span>
                  <p className="text-foreground font-medium">{t.familyMembers}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Property :</span>
                  <p className="text-foreground font-medium">{t.property}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Unit :</span>
                  <p className="text-foreground font-medium">{t.unit}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Lease Start Date :</span>
                  <p className="text-foreground font-medium">{t.leaseStart}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Lease End Date :</span>
                  <p className="text-foreground font-medium">{t.leaseEnd}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
