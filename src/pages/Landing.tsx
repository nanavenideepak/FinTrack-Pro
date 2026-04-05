import React from "react";
import HeroSection, { HeroSectionComponentData } from "@/components/ui/hero-section";

const financeHeroData: HeroSectionComponentData = {
  navbar: {
    logoText: "FinTrack Pro",
    navLinks: [
      { text: "Features", href: "#features" },
      { text: "Security", href: "#security" },
      { text: "Documentation", href: "#docs" },
    ],
    authLinks: [
      { type: "button-primary", text: "Go to Dashboard", href: "/dashboard" },
    ],
  },
  heroContent: {
    subheadline: "Smart Personal Finance",
    headline: "Take Full Control of Your Financial Future",
    description: "Track your spending, set intelligent budget goals, and gain actionable insights with a sleek, lightning-fast dashboard designed for you.",
    secondaryCtaText: "Learn More",
    secondaryCtaLink: "#features",
    primaryCtaText: "Access Dashboard",
    primaryCtaLink: "/dashboard",
  },
  appPreview: {
    headerControls: {
      filters: [
        { label: "Category", icon: "folder", dropdown: true },
        { label: "Type", icon: "info", dropdown: true },
        { label: "Date Range", icon: "calendar", dropdown: true },
      ],
      actions: [
        { type: "button-outline", text: "Export CSV", icon: "download" },
        { type: "button-primary", text: "New Transaction", icon: "plus" },
      ],
    },
    appDataTable: {
      headers: [
        { id: "desc", label: "Description", icon: "document" },
        { id: "category", label: "Category", icon: "folder" },
        { id: "type", label: "Type", icon: "info" },
        { id: "date", label: "Date", icon: "calendar" },
        { id: "amount", label: "Amount", icon: "document" },
      ],
      data: [
        {
          id: 1,
          name: "Apple Store",
          assignee: ["Electronics"],
          status: "Expense",
          dueDate: "2023-11-20",
          project: "- ₹95,000",
          statusColor: "rose",
        },
        {
          id: 2,
          name: "Acme Corp Salary",
          assignee: ["Income"],
          status: "Income",
          dueDate: "2023-11-18",
          project: "+ ₹85,000",
          statusColor: "emerald",
        },
        {
          id: 3,
          name: "Netflix Subscription",
          assignee: ["Entertainment"],
          status: "Expense",
          dueDate: "2023-11-15",
          project: "- ₹499",
          statusColor: "rose",
        },
        {
          id: 4,
          name: "Uber Rides",
          assignee: ["Transportation"],
          status: "Expense",
          dueDate: "2023-11-12",
          project: "- ₹1,200",
          statusColor: "rose",
        },
        {
          id: 5,
          name: "Freelance Client",
          assignee: ["Income"],
          status: "Income",
          dueDate: "2023-11-10",
          project: "+ ₹12,500",
          statusColor: "emerald",
        },
      ],
    },
  },
};

export default function Landing() {
  return <HeroSection data={financeHeroData} />;
}
