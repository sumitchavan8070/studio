'use client';

import * as React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { comparePrices } from '@/app/actions';
import { Loader } from './loader';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { Icons } from './icons';

type PriceResult = {
  recommendation: string;
  sourcesCompared: string[];
};

type PriceComparisonModalProps = {
  gameName: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export function PriceComparisonModal({
  gameName,
  isOpen,
  onOpenChange,
}: PriceComparisonModalProps) {
  const [isLoading, setIsLoading] = React.useState(false);
  const [result, setResult] = React.useState<PriceResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const { toast } = useToast();
  const [isCopied, setIsCopied] = React.useState(false);

  React.useEffect(() => {
    if (isOpen && gameName) {
      const fetchPrices = async () => {
        setIsLoading(true);
        setResult(null);
        setError(null);
        setIsCopied(false);
        const response = await comparePrices({ gameName });
        if ('error' in response) {
          setError(response.error);
        } else {
          setResult(response);
        }
        setIsLoading(false);
      };
      fetchPrices();
    }
  }, [isOpen, gameName]);

  const handleCopy = () => {
    if (result?.recommendation) {
      navigator.clipboard.writeText(result.recommendation);
      setIsCopied(true);
      toast({
        title: 'Copied!',
        description: 'Recommendation copied to clipboard.',
      });
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-primary">
            Price Comparison
          </DialogTitle>
          <DialogDescription>
            AI is finding the best deal for{' '}
            <span className="font-bold text-accent">{gameName}</span>.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isLoading && <Loader text="Comparing prices..." />}
          {error && (
            <div className="text-center text-destructive">
              <p>Oops! Something went wrong.</p>
              <p className="text-sm">{error}</p>
            </div>
          )}
          {result && (
            <div className="space-y-4 animate-in fade-in-50">
              <div>
                <h3 className="font-semibold text-lg text-accent">
                  Best Deal Found:
                </h3>
                <div className="mt-2 flex items-center gap-2 rounded-lg border bg-secondary/50 p-3">
                  <p className="flex-grow text-foreground">{result.recommendation}</p>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleCopy}
                    aria-label="Copy recommendation"
                  >
                    {isCopied ? <Icons.Check className="h-4 w-4 text-primary" /> : <Icons.Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-muted-foreground">
                  Sources Compared:
                </h4>
                <p className="text-sm text-muted-foreground">
                  {result.sourcesCompared.join(', ')}
                </p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
