import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/5 bg-background text-center">
      <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm">
        <p>Made with</p>
        <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
        <p>by Ranjith. © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
