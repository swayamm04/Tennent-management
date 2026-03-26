"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  UserCircle,
  KeyRound,
  Settings as SettingsIcon,
  Building2,
  Mail,
  CreditCard,
  ShieldCheck,
  FileText,
  MessageSquare,
  User,
} from "lucide-react";

const settingsTabs = [
  { label: "User Profile", desc: "User Account Profile Settings", icon: User },
  { label: "Password", desc: "Password Settings", icon: KeyRound },
  { label: "General", desc: "General Settings", icon: SettingsIcon },
  { label: "Company", desc: "Company Settings", icon: Building2 },
  { label: "Email", desc: "Email SMTP Settings", icon: Mail },
  { label: "Payment", desc: "Payment Settings", icon: CreditCard },
  { label: "2 Factors Authentication", desc: "2 Factors Authentication Settings", icon: ShieldCheck },
  { label: "Agreement", desc: "Agreement Settings", icon: FileText },
  { label: "twilio Settings", desc: "twilio Settings", icon: MessageSquare },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("User Profile");

  return (
    <DashboardLayout>
      <div className="bg-card rounded-xl card-elevated">
        <div className="flex flex-col md:flex-row">
          {/* Left Tabs */}
          <div className="w-full md:w-72 border-r border-border p-4 space-y-1">
            {settingsTabs.map((tab) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === tab.label
                    ? "bg-accent text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <tab.icon className="w-5 h-5 shrink-0" />
                <div>
                  <p className="text-sm font-medium">{tab.label}</p>
                  <p className="text-xs text-muted-foreground">{tab.desc}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Right Content */}
          <div className="flex-1 p-8">
            {activeTab === "User Profile" && (
              <div>
                <div className="flex justify-center mb-8">
                  <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                    <UserCircle className="w-16 h-16 text-muted-foreground" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Name</Label>
                    <Input defaultValue="Owner" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input defaultValue="owner@gmail.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input placeholder="Enter your Phone Number" />
                  </div>
                  <div className="space-y-2">
                    <Label>Profile</Label>
                    <Input type="file" />
                  </div>
                </div>
                <div className="flex justify-end mt-8">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Save
                  </Button>
                </div>
              </div>
            )}

            {activeTab !== "User Profile" && (
              <div className="flex items-center justify-center h-64 text-muted-foreground">
                <p className="text-lg">{activeTab} settings coming soon...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
