import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/nfts", label: "All NFTs" },
  { to: "/mint", label: "Mint NFT" },
  { to: "/buy-access", label: "Buy Access" },  // new nav item
];


const Header = () => {
  const [open, setOpen] = useState(false);
  const [account, setAccount] = useState<string | null>(null);

  const truncateAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        toast({
          title: "MetaMask not detected",
          description: "Install MetaMask to connect your wallet.",
        });
        window.open("https://metamask.io/download/", "_blank");
        return;
      }
      const accounts = (await window.ethereum.request({ method: "eth_requestAccounts" })) as string[];
      const addr = accounts?.[0];
      if (addr) {
        setAccount(addr);
        toast({ title: "Wallet connected", description: truncateAddress(addr) });
      }
    } catch (err: any) {
      toast({
        title: "Connection failed",
        description: err?.message ?? "User rejected the request.",
      });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="font-semibold tracking-tight text-lg">
          StreamMint
        </Link>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm ${isActive ? "text-foreground" : "text-foreground/80 hover:text-foreground"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Button asChild variant="hero" size="sm">
            <Link to="/nfts">Explore All</Link>
          </Button>
          {account ? (
            <Button
              variant="outline"
              size="sm"
              className="font-mono"
              onClick={() => {
                navigator.clipboard.writeText(account);
                toast({ title: "Copied", description: "Address copied to clipboard" });
              }}
            >
              {truncateAddress(account)}
            </Button>
          ) : (
            <Button variant="secondary" size="sm" onClick={connectWallet}>
              Connect Wallet
            </Button>
          )}
        </nav>

        <button
          aria-label="Toggle menu"
          className="md:hidden inline-flex items-center justify-center rounded-md border border-border p-2 text-foreground/80 hover:text-foreground hover:bg-accent"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background/95">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-base ${isActive ? "text-foreground" : "text-foreground/80 hover:text-foreground"}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button asChild variant="hero" size="sm" onClick={() => setOpen(false)}>
              <Link to="/nfts">Explore All</Link>
            </Button>
            {account ? (
              <Button
                variant="outline"
                size="sm"
                className="font-mono"
                onClick={() => {
                  navigator.clipboard.writeText(account);
                  toast({ title: "Copied", description: "Address copied to clipboard" });
                }}
              >
                {truncateAddress(account)}
              </Button>
            ) : (
              <Button variant="secondary" size="sm" onClick={() => { connectWallet(); setOpen(false); }}>
                Connect Wallet
              </Button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
