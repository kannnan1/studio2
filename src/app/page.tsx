import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { CheckCircle, MessageSquare, Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-card">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                  Navigate Regulatory Complexity with Confidence
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  MRM Regulations Hub provides financial institutions with the
                  tools and insights needed to stay ahead of evolving model risk
                  management standards.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/regulations">Explore Regulations</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="#">Contact Sales</Link>
                </Button>
              </div>
            </div>
            <Carousel
              className="w-full max-w-lg mx-auto lg:order-last"
              opts={{
                loop: true,
              }}
            >
              <CarouselContent>
                <CarouselItem>
                  <Image
                    src="https://cdn.prod.website-files.com/6467508a50c9cba3661cc696/65842cb73dc865c2b1ff4cf9_Group%2042611.webp"
                    width="600"
                    height="400"
                    alt="MRM Vault"
                    data-ai-hint="MRM Vault"
                    className="aspect-video overflow-hidden rounded-xl object-contain"
                  />
                </CarouselItem>
                <CarouselItem>
                  <Image
                    src="https://cdn.prod.website-files.com/6467508a50c9cba3661cc696/646ca5e7f9a86b1e25046f88_Nimbus%20Uno%20-%20Landing%20page%20asset.svg"
                    width="600"
                    height="400"
                    alt="Nimbus"
                    data-ai-hint="Nimbus"
                    className="aspect-video overflow-hidden rounded-xl object-contain"
                  />
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>
        </div>
      </section>
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                Key Features
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Streamline Your Compliance Workflow
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our platform is designed to simplify regulation tracking,
                analysis, and reporting, saving you time and reducing risk.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-md">
                  <Search className="h-6 w-6" />
                </div>
                <CardTitle>AI-Powered Search</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Instantly find relevant regulations with our intelligent
                  search. Filter by jurisdiction, agency, and industry to
                  pinpoint what you need.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-md">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <CardTitle>Regulation Chatbot</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Get clear answers to your compliance questions. Our AI
                  chatbot provides expert insights based on the regulatory
                  texts.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-primary text-primary-foreground p-3 rounded-md">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <CardTitle>Actionable Summaries</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Understand complex regulations at a glance with key
                  takeaways and action items tailored for financial
                  institutions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
