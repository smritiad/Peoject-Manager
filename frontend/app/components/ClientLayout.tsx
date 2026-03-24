"use client";

import { useState } from "react";
import { SideNavbar } from "./SideNavbar";
import { Menu } from "lucide-react";

import { createContext, useContext } from "react";

interface SidebarContextType {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (isOpen: boolean) => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider");
  }
  return context;
}

export function HamburgerButton() {
  const { isSidebarOpen, setIsSidebarOpen } = useSidebar();
  
  return (
    <button 
      onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      className="p-2 rounded-lg hover:bg-gray-200 transition-colors mr-2"
    >
      <Menu size={24} className="text-black" />
    </button>
  );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <SidebarContext.Provider value={{ isSidebarOpen, setIsSidebarOpen }}>
      <div className="flex min-h-screen bg-gray-50/50">
        {/* Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black/50 transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
        
        {/* Sidebar - Slides in/out on all devices, completely solid opacity */}
        <div 
          className={`fixed inset-y-0 left-0 z-[60] transform transition-transform duration-300 ease-in-out bg-white shadow-2xl border-r border-gray-200 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <SideNavbar onClose={() => setIsSidebarOpen(false)} />
        </div>

        <div className="flex-1 flex flex-col min-w-0">
          {children}
        </div>
      </div>
    </SidebarContext.Provider>
  );
}
