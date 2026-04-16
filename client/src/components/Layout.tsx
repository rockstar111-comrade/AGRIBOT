// import { ReactNode } from "react";
// import { Link, useLocation } from "wouter";
// import { useAuth } from "@/hooks/use-auth";
// import { 
//   Sprout, 
//   MessageSquare, 
//   Scan, 
//   LogOut, 
//   Menu, 
//   User,
//   History
// } from "lucide-react";
// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// export function Layout({ children }: { children: ReactNode }) {
//   const [location] = useLocation();
//   const { user, logout } = useAuth();
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   const isActive = (path: string) => location === path;

//   const navItems = [
//     { href: "/", label: "Home", icon: Sprout },
//     { href: "/chat", label: "AI Assistant", icon: MessageSquare },
//     { href: "/disease", label: "Disease Detector", icon: Scan },
//     { href: "/history", label: "History", icon: History },
//   ];

//   return (
//     <div className="min-h-screen bg-background flex flex-col md:flex-row">
//       {/* Mobile Header */}
//       <div className="md:hidden bg-card border-b border-border p-4 flex justify-between items-center sticky top-0 z-50">
//         <div className="flex items-center gap-2 text-primary font-bold text-xl font-display">
//           <Sprout className="w-6 h-6" />
//           <span>AgriBot</span>
//         </div>
//         <button 
//           onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//           className="p-2 text-foreground hover:bg-muted rounded-lg"
//         >
//           <Menu className="w-6 h-6" />
//         </button>
//       </div>

//       {/* Mobile Menu Overlay */}
//       <AnimatePresence>
//         {isMobileMenuOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             className="md:hidden fixed inset-0 top-16 bg-card z-40 p-4 border-b border-border"
//           >
//             <nav className="flex flex-col gap-2">
//               {navItems.map((item) => (
//                 <Link 
//                   key={item.href} 
//                   href={item.href}
//                   className={`
//                     flex items-center gap-3 p-4 rounded-xl font-medium transition-all
//                     ${isActive(item.href) 
//                       ? "bg-primary text-white shadow-lg shadow-primary/20" 
//                       : "text-muted-foreground hover:bg-muted"}
//                   `}
//                   onClick={() => setIsMobileMenuOpen(false)}
//                 >
//                   <item.icon className="w-5 h-5" />
//                   {item.label}
//                 </Link>
//               ))}
//               <button
//                 onClick={() => logout.mutate()}
//                 className="flex items-center gap-3 p-4 rounded-xl font-medium text-destructive hover:bg-destructive/10 transition-all mt-4"
//               >
//                 <LogOut className="w-5 h-5" />
//                 Sign Out
//               </button>
//             </nav>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Desktop Sidebar */}
//       <aside className="hidden md:flex flex-col w-72 bg-card border-r border-border h-screen sticky top-0 p-6 shadow-xl shadow-black/5 z-20">
//         <div className="flex items-center gap-3 text-primary font-bold text-2xl font-display mb-10 px-2">
//           <div className="bg-primary/10 p-2 rounded-lg">
//             <Sprout className="w-8 h-8" />
//           </div>
//           <span>AgriBot</span>
//         </div>

//         <nav className="flex-1 space-y-2">
//           {navItems.map((item) => (
//             <Link 
//               key={item.href} 
//               href={item.href}
//               className={`
//                 flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200
//                 ${isActive(item.href) 
//                   ? "bg-primary text-white shadow-lg shadow-primary/25 translate-x-1" 
//                   : "text-muted-foreground hover:bg-muted hover:text-primary"}
//               `}
//             >
//               <item.icon className="w-5 h-5" />
//               {item.label}
//             </Link>
//           ))}
//         </nav>

//         <div className="mt-auto pt-6 border-t border-border">
//           <div className="flex items-center gap-3 px-4 py-3 mb-2">
//             <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold shadow-md">
//               {user?.username?.charAt(0).toUpperCase()}
//             </div>
//             <div className="overflow-hidden">
//               <p className="font-semibold text-foreground truncate">{user?.username}</p>
//               <p className="text-xs text-muted-foreground">Free Plan</p>
//             </div>
//           </div>
//           <button
//             onClick={() => logout.mutate()}
//             className="w-full flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-destructive transition-colors"
//           >
//             <LogOut className="w-4 h-4" />
//             Sign Out
//           </button>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 overflow-y-auto bg-background">
//         <div className="max-w-7xl mx-auto p-4 md:p-8">
//           {children}
//         </div>
//       </main>
//     </div>
//   );
// }





import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import {
  Sprout,
  MessageSquare,
  Scan,
  LogOut,
  Menu,
  History,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isChatPage = location === "/chat";

  const isActive = (path: string) => location === path;

  const navItems = [
    { href: "/", label: "Home", icon: Sprout },
    { href: "/chat", label: "AI Assistant", icon: MessageSquare },
    { href: "/disease", label: "Disease Detector", icon: Scan },
    { href: "/history", label: "History", icon: History },
  ];

  return (
    <div className="h-screen w-screen bg-background flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden bg-card border-b border-border p-4 flex justify-between items-center shrink-0">
        {/* <div className="flex items-center gap-2 text-primary font-bold text-xl">
          <Sprout className="w-6 h-6" />
          <span>AgriBot</span>
        </div> */}
        <div className="flex items-center gap-3 font-bold">
  <Sprout className="text-emerald-400" />
  <span
    className="
      text-xl md:text-2xl font-extrabold
      bg-gradient-to-r from-emerald-400 via-green-400 to-lime-400
      bg-clip-text text-transparent
      drop-shadow-[0_0_10px_rgba(52,211,153,0.55)]
    "
  >
    AgriBot Assistant
  </span>
</div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-foreground hover:bg-muted rounded-lg"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden fixed inset-0 top-16 bg-card z-40 p-4"
          >
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 p-4 rounded-xl font-medium ${
                    isActive(item.href)
                      ? "bg-primary text-white"
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </Link>
              ))}
              <button
                onClick={() => logout.mutate()}
                className="flex items-center gap-3 p-4 text-destructive mt-4"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className="hidden md:flex w-72 flex-col bg-card border-r border-border h-full p-6 shrink-0">
        <div className="flex items-center gap-3 text-primary font-bold text-2xl mb-10">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Sprout className="w-8 h-8" />
          </div>
          AgriBot
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
                isActive(item.href)
                  ? "bg-primary text-white"
                  : "text-muted-foreground hover:bg-muted"
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-border pt-4">
          <div className="flex items-center gap-3 px-2 py-3">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center font-bold">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold">{user?.username}</p>
              <p className="text-xs text-muted-foreground">Free Plan</p>
            </div>
          </div>
          <button
            onClick={() => logout.mutate()}
            className="w-full flex items-center gap-2 px-2 py-2 text-sm text-muted-foreground hover:text-destructive"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 h-full overflow-hidden bg-background">
        {isChatPage ? (
          children
        ) : (
          <div className="max-w-7xl mx-auto p-4 md:p-8 h-full overflow-y-auto">
            {children}
          </div>
        )}
      </main>
    </div>
  );
}
