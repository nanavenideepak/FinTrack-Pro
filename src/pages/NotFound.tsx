import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Wallet } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <div className="flex-1 flex flex-col min-h-screen">
      <Navbar title="Page Not Found" />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex flex-col items-center justify-center p-6 text-center"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 mb-6">
          <Wallet className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">404</h1>
        <h2 className="text-xl font-semibold mb-2">Looks like you're lost!</h2>
        <p className="text-muted-foreground max-w-sm mb-8">
          The page you are looking for doesn't exist or has been moved. Don't worry, your finances are still intact.
        </p>
        <Link
          to="/dashboard"
          className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}
