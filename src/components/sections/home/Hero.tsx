'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Zap, BarChart3, HeadphonesIcon, CheckCircle, Play } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useState } from 'react';

const DEFAULT_HERO = {
  headline: 'Transform Your Financial Operations with Next-Generation Technology',
  subheadline:
    'Streamline payments, optimize cash flow, and scale your business with our comprehensive fintech platform trusted by over 10,000 companies worldwide.',
  primaryCtaText: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'View Demo',
  secondaryCtaHref: '/demo',
  features: [
    'Bank-grade security & compliance',
    'Real-time transaction processing',
    'Advanced analytics & reporting',
    '24/7 dedicated support',
  ],
  trustIndicators: ['SOC 2 Certified', 'PCI DSS Compliant', '99.9% Uptime'],
  statsLabel: 'Trusted by',
  statsValue: '10,000+',
  statsDescription: 'companies worldwide',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isHovered, setIsHovered] = useState(false);

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const featureIcons = [Shield, Zap, BarChart3, HeadphonesIcon];

  return (
    <section id="hero" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {config.trustIndicators.map((indicator, idx) => (
              <Badge
                key={idx}
                variant="secondary"
                className="bg-muted text-muted-foreground px-4 py-2"
              >
                <span data-editable={`trustIndicators[${idx}]`}>{indicator}</span>
              </Badge>
            ))}
          </div>

          {/* Main Content */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6">
              <span data-editable="headline">{config.headline}</span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto mb-10 leading-relaxed">
              <span data-editable="subheadline">{config.subheadline}</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold transition-all duration-200"
                onClick={handlePrimaryClick}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="bg-background text-foreground border-border hover:bg-accent hover:text-accent-foreground px-8 py-4 text-lg font-semibold transition-all duration-200"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <Play className="w-5 h-5 mr-2" />
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>

            {/* Stats */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 text-muted-foreground">
                <span data-editable="statsLabel">{config.statsLabel}</span>
                <span className="text-2xl font-bold text-primary" data-editable="statsValue">
                  {config.statsValue}
                </span>
                <span data-editable="statsDescription">{config.statsDescription}</span>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {config.features.map((feature, idx) => {
              const IconComponent = featureIcons[idx] || CheckCircle;
              return (
                <Card
                  key={idx}
                  className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-200"
                >
                  <CardContent className="p-6 text-center">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <p className="font-medium text-sm leading-relaxed">
                      <span data-editable={`features[${idx}]`}>{feature}</span>
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
