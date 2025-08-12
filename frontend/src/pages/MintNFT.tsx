import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { getContractWithSignerFromWindow } from "@/lib/contract";
import { parseEther } from "ethers";

const MintNFT = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const metadataURL = (form.elements.namedItem("metadataURL") as HTMLInputElement).value;
    const priceEth = "0.1";

    try {
      if (!window.ethereum) {
        toast({ title: "Please connect a wallet first." });
        setLoading(false);
        return;
      }

      const contract = await getContractWithSignerFromWindow();
      const priceWei = parseEther(priceEth);

      // Mint NFT using the metadata URL directly
      const tx = await contract.mint(metadataURL, priceWei, { value: priceWei });
      await tx.wait();

      toast({ title: "NFT minted successfully!" });
      form.reset();
    } catch (err: any) {
      console.error(err);
      toast({ title: "Error minting NFT", description: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Mint Video NFT | Create Your Token</title>
      </Helmet>
      <main className="container mx-auto px-4 py-10">
        <section className="mx-auto max-w-2xl space-y-8">
          <h1 className="text-3xl md:text-4xl font-semibold">Mint a Video NFT</h1>
          <form onSubmit={handleSubmit} className="space-y-6 rounded-lg border border-border bg-card/60 p-6">
            <div className="space-y-2">
              <Label htmlFor="metadataURL">Metadata JSON URL</Label>
              <Input
                id="metadataURL"
                name="metadataURL"
                type="url"
                placeholder="https://yourhost.com/metadata/1.json"
                required
              />
            </div>
            <Button type="submit" variant="hero" disabled={loading}>
              {loading ? "Minting..." : "Mint NFT"}
            </Button>
          </form>
        </section>
      </main>
    </>
  );
};

export default MintNFT;
