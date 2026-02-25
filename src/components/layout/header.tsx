"use client";

import Link from "next/link";
import { FileText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <FileText className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-bold">CVBuilder.ai</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            href="/templates"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Templates
          </Link>
          <Link
            href="/create"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            Create CV
          </Link>
        </nav>

        <Link href="/create">
          <Button className="gap-2">
            <Sparkles className="h-4 w-4" />
            Start Free
          </Button>
        </Link>
      </div>
    </header>
  );
}
