import Link from "next/link"
import { Metadata } from "next"
import {
  FileQuestion,
  HelpCircle,
  LifeBuoy,
  MessageSquare,
  Search,
  Send,
  ShieldAlert,
  ShoppingCart,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export const metadata: Metadata = {
  title: "EsportGate Support Center - Get Help & Find Answers",
  description: "Access our comprehensive support center for help with tournaments, account issues, technical problems, and more. Browse FAQs or contact our support team.",
}

export default function SupportPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-[#1A0F2B]">
        <AppSidebar />
        <main className="flex-1 overflow-auto">
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#4F3580] bg-[#1A0F2B]/95 px-4 backdrop-blur">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="text-[#F0C14B]" />
              <h1 className="text-xl font-bold text-white">SUPPORT</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search support articles..."
                  className="w-64 rounded-full border-[#4F3580] bg-[#2D1B4A] pl-10 text-white placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                />
              </div>
              <Link href="/store">
                <Button
                  variant="outline"
                  className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Store
                </Button>
              </Link>
            </div>
          </header>

          {/* Hero Section */}
          <section className="relative bg-gradient-to-br from-[#1A0F2B] via-[#2D1B4A] to-[#3F2869] py-12">
            <div className="absolute inset-0 z-0 overflow-hidden">
              <div className="absolute -left-20 top-20 h-40 w-40 rounded-full bg-[#F0C14B]/10 blur-3xl"></div>
              <div className="absolute right-20 top-10 h-60 w-60 rounded-full bg-[#F0C14B]/5 blur-3xl"></div>
              <div className="absolute bottom-10 right-40 h-40 w-40 rounded-full bg-[#F0C14B]/10 blur-3xl"></div>
            </div>
            <div className="container relative z-10 mx-auto px-4">
              <div className="flex flex-col items-center justify-center text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#3F2869]">
                  <HelpCircle className="h-10 w-10 text-[#F0C14B]" />
                </div>
                <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                  HOW CAN WE <span className="text-[#F0C14B]">HELP?</span>
                </h1>
                <p className="mb-8 max-w-2xl text-lg text-gray-300">
                  Find answers, report issues, and get the support you need to enhance your gaming experience.
                </p>
                <div className="relative mx-auto mb-8 w-full max-w-2xl">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search for help articles, FAQs, or topics..."
                    className="h-12 rounded-full border-[#4F3580] bg-[#2D1B4A]/80 pl-12 pr-4 text-white backdrop-blur-sm placeholder:text-gray-400 focus:border-[#F0C14B] focus:ring-[#F0C14B]"
                  />
                </div>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                    <FileQuestion className="mr-2 h-5 w-5" />
                    Browse FAQs
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[#4F3580] bg-transparent text-white hover:border-[#F0C14B] hover:bg-[#3F2869] hover:text-[#F0C14B]"
                  >
                    <MessageSquare className="mr-2 h-5 w-5" />
                    Contact Support
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Main Content Tabs */}
          <section className="py-8">
            <div className="container mx-auto px-4">
              <Tabs defaultValue="faq" className="w-full">
                <TabsList className="mb-8 grid w-full grid-cols-3 bg-[#2D1B4A]">
                  <TabsTrigger
                    value="faq"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    <FileQuestion className="mr-2 h-4 w-4" />
                    Frequently Asked Questions
                  </TabsTrigger>
                  <TabsTrigger
                    value="report"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    <ShieldAlert className="mr-2 h-4 w-4" />
                    Report a Cheater
                  </TabsTrigger>
                  <TabsTrigger
                    value="help"
                    className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
                  >
                    <LifeBuoy className="mr-2 h-4 w-4" />
                    Help Centre
                  </TabsTrigger>
                </TabsList>

                {/* FAQ Tab */}
                <TabsContent value="faq" className="mt-0">
                  <div className="grid gap-8 md:grid-cols-3">
                    {/* FAQ Categories */}
                    <div className="md:col-span-1">
                      <div className="mb-6">
                        <h2 className="text-xl font-bold text-white">
                          Categories
                          <div className="mt-1 h-1 w-12 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <div className="space-y-2">
                        {faqCategories.map((category, index) => (
                          <div
                            key={index}
                            className={`rounded-lg border ${
                              index === 0 ? "border-[#F0C14B]" : "border-[#4F3580]"
                            } bg-[#2D1B4A] p-3 transition-all hover:border-[#F0C14B]`}
                          >
                            <div className="flex items-center gap-3">
                              {getCategoryIcon(category.icon)}
                              <div>
                                <h3 className="font-medium text-white">{category.name}</h3>
                                <p className="text-sm text-gray-400">{category.description}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-8 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <h3 className="mb-4 font-bold text-white">Can't find what you're looking for?</h3>
                        <p className="mb-4 text-sm text-gray-300">
                          Our support team is ready to assist you with any questions or issues you may have.
                        </p>
                        <Button className="w-full bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Contact Support
                        </Button>
                      </div>
                    </div>

                    {/* FAQ Accordion */}
                    <div className="md:col-span-2">
                      <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-white">
                          Account & Profile
                          <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <Accordion type="single" collapsible className="w-full">
                        {accountFaqs.map((faq, index) => (
                          <AccordionItem key={index} value={`item-${index}`} className="border-b border-[#4F3580] py-2">
                            <AccordionTrigger className="text-left font-medium text-white hover:text-[#F0C14B]">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-gray-300">{faq.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>

                      <div className="mb-6 mt-8 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-white">
                          Tournaments & Competitions
                          <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <Accordion type="single" collapsible className="w-full">
                        {tournamentFaqs.map((faq, index) => (
                          <AccordionItem
                            key={index}
                            value={`tournament-${index}`}
                            className="border-b border-[#4F3580] py-2"
                          >
                            <AccordionTrigger className="text-left font-medium text-white hover:text-[#F0C14B]">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-gray-300">{faq.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>

                      <div className="mb-6 mt-8 flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-white">
                          Technical Issues
                          <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <Accordion type="single" collapsible className="w-full">
                        {technicalFaqs.map((faq, index) => (
                          <AccordionItem
                            key={index}
                            value={`technical-${index}`}
                            className="border-b border-[#4F3580] py-2"
                          >
                            <AccordionTrigger className="text-left font-medium text-white hover:text-[#F0C14B]">
                              {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-gray-300">{faq.answer}</AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  </div>
                </TabsContent>

                {/* Report a Cheater Tab */}
                <TabsContent value="report" className="mt-0">
                  <div className="grid gap-8 md:grid-cols-3">
                    <div className="md:col-span-2">
                      <div className="mb-6">
                        <h2 className="text-2xl font-bold text-white">
                          Report a Cheater
                          <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                        </h2>
                        <p className="mt-2 text-gray-300">
                          We take fair play seriously. If you suspect someone is cheating, please fill out this form
                          with as much detail as possible to help our team investigate.
                        </p>
                      </div>

                      <div className="rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-6">
                        <form className="space-y-6">
                          <div className="grid gap-6 md:grid-cols-2">
                            <div className="space-y-2">
                              <label htmlFor="game" className="block text-sm font-medium text-white">
                                Game
                              </label>
                              <Select>
                                <SelectTrigger className="border-[#4F3580] bg-[#1A0F2B] text-white">
                                  <SelectValue placeholder="Select game" />
                                </SelectTrigger>
                                <SelectContent className="border-[#4F3580] bg-[#1A0F2B] text-white">
                                  <SelectItem value="valorant">Valorant</SelectItem>
                                  <SelectItem value="league">League of Legends</SelectItem>
                                  <SelectItem value="fortnite">Fortnite</SelectItem>
                                  <SelectItem value="apex">Apex Legends</SelectItem>
                                  <SelectItem value="cs">Counter-Strike</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div className="space-y-2">
                              <label htmlFor="tournament" className="block text-sm font-medium text-white">
                                Tournament/Match (if applicable)
                              </label>
                              <Input
                                id="tournament"
                                placeholder="Enter tournament or match name"
                                className="border-[#4F3580] bg-[#1A0F2B] text-white placeholder:text-gray-500"
                              />
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label htmlFor="cheater-username" className="block text-sm font-medium text-white">
                              Suspected Cheater's Username
                            </label>
                            <Input
                              id="cheater-username"
                              placeholder="Enter username"
                              className="border-[#4F3580] bg-[#1A0F2B] text-white placeholder:text-gray-500"
                              required
                            />
                          </div>

                          <div className="space-y-2">
                            <label htmlFor="cheat-type" className="block text-sm font-medium text-white">
                              Type of Cheating
                            </label>
                            <Select>
                              <SelectTrigger className="border-[#4F3580] bg-[#1A0F2B] text-white">
                                <SelectValue placeholder="Select type of cheating" />
                              </SelectTrigger>
                              <SelectContent className="border-[#4F3580] bg-[#1A0F2B] text-white">
                                <SelectItem value="aimbot">Aimbot/Aim Assistance</SelectItem>
                                <SelectItem value="wallhack">Wallhack/ESP</SelectItem>
                                <SelectItem value="speedhack">Speed/Movement Hacks</SelectItem>
                                <SelectItem value="teaming">Teaming in Solo Modes</SelectItem>
                                <SelectItem value="exploits">Exploiting Game Bugs</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <label htmlFor="description" className="block text-sm font-medium text-white">
                              Description of Incident
                            </label>
                            <Textarea
                              id="description"
                              placeholder="Please provide a detailed description of what happened..."
                              className="min-h-[150px] border-[#4F3580] bg-[#1A0F2B] text-white placeholder:text-gray-500"
                              required
                            />
                          </div>

                          <div className="space-y-2">
                            <label htmlFor="evidence" className="block text-sm font-medium text-white">
                              Evidence Links (Optional)
                            </label>
                            <Input
                              id="evidence"
                              placeholder="Links to videos, screenshots, or replays"
                              className="border-[#4F3580] bg-[#1A0F2B] text-white placeholder:text-gray-500"
                            />
                            <p className="text-xs text-gray-400">
                              Providing evidence greatly increases the chances of successful action being taken.
                            </p>
                          </div>

                          <div className="space-y-2">
                            <label htmlFor="contact" className="block text-sm font-medium text-white">
                              Your Email (Optional)
                            </label>
                            <Input
                              id="contact"
                              type="email"
                              placeholder="Enter your email if you'd like to be contacted about this report"
                              className="border-[#4F3580] bg-[#1A0F2B] text-white placeholder:text-gray-500"
                            />
                          </div>

                          <div className="pt-4">
                            <Button className="w-full bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                              <ShieldAlert className="mr-2 h-4 w-4" />
                              Submit Report
                            </Button>
                          </div>
                        </form>
                      </div>
                    </div>

                    <div>
                      <div className="mb-6">
                        <h2 className="text-xl font-bold text-white">
                          Reporting Guidelines
                          <div className="mt-1 h-1 w-12 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <div className="rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <div className="space-y-4">
                          <div>
                            <h3 className="mb-2 font-bold text-white">What happens after reporting?</h3>
                            <p className="text-sm text-gray-300">
                              Our anti-cheat team reviews all reports within 24-48 hours. If sufficient evidence is
                              found, appropriate action will be taken against the reported player.
                            </p>
                          </div>

                          <div>
                            <h3 className="mb-2 font-bold text-white">What makes a good report?</h3>
                            <ul className="list-inside list-disc space-y-1 text-sm text-gray-300">
                              <li>Specific details about the incident</li>
                              <li>Exact username of the suspected cheater</li>
                              <li>Time and date of the occurrence</li>
                              <li>Video evidence or screenshots if available</li>
                              <li>Names of other witnesses if applicable</li>
                            </ul>
                          </div>

                          <div>
                            <h3 className="mb-2 font-bold text-white">False reporting</h3>
                            <p className="text-sm text-gray-300">
                              Please ensure your reports are made in good faith. Intentionally false reporting to harass
                              other players may result in action against your account.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <h3 className="mb-4 font-bold text-white">Our Anti-Cheat Commitment</h3>
                        <p className="mb-4 text-sm text-gray-300">
                          We're committed to maintaining fair play across all tournaments and games on our platform.
                        </p>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3F2869] text-[#F0C14B]">
                              1
                            </div>
                            <div>
                              <h4 className="font-medium text-white">Advanced Detection</h4>
                              <p className="text-xs text-gray-400">
                                We use sophisticated systems to detect unusual patterns of play.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3F2869] text-[#F0C14B]">
                              2
                            </div>
                            <div>
                              <h4 className="font-medium text-white">Dedicated Team</h4>
                              <p className="text-xs text-gray-400">
                                Our anti-cheat specialists review reports and evidence daily.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3F2869] text-[#F0C14B]">
                              3
                            </div>
                            <div>
                              <h4 className="font-medium text-white">Swift Action</h4>
                              <p className="text-xs text-gray-400">
                                Confirmed cheaters face immediate consequences, from warnings to permanent bans.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {/* Help Centre Tab */}
                <TabsContent value="help" className="mt-0">
                  <div className="grid gap-8 md:grid-cols-3">
                    <div className="md:col-span-2">
                      <div className="mb-6">
                        <h2 className="text-2xl font-bold text-white">
                          Help Centre
                          <div className="mt-1 h-1 w-16 bg-[#F0C14B]"></div>
                        </h2>
                        <p className="mt-2 text-gray-300">
                          Browse our help articles or contact our support team for personalized assistance.
                        </p>
                      </div>

                      {/* Popular Help Articles */}
                      <div className="mb-8">
                        <h3 className="mb-4 text-xl font-bold text-white">Popular Help Articles</h3>
                        <div className="grid gap-4 sm:grid-cols-2">
                          {popularHelpArticles.map((article, index) => (
                            <Card
                              key={index}
                              className="border-[#4F3580] bg-[#2D1B4A] transition-all hover:border-[#F0C14B]"
                            >
                              <CardHeader className="pb-2">
                                <CardTitle className="text-lg text-white">{article.title}</CardTitle>
                                <CardDescription className="text-gray-400">
                                  {article.category} • {article.readTime}
                                </CardDescription>
                              </CardHeader>
                              <CardContent>
                                <p className="text-sm text-gray-300">{article.excerpt}</p>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>

                      {/* Contact Support Form */}
                      <div>
                        <h3 className="mb-4 text-xl font-bold text-white">Contact Support</h3>
                        <div className="rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-6">
                          <form className="space-y-6">
                            <div className="grid gap-6 md:grid-cols-2">
                              <div className="space-y-2">
                                <label htmlFor="name" className="block text-sm font-medium text-white">
                                  Your Name
                                </label>
                                <Input
                                  id="name"
                                  placeholder="Enter your name"
                                  className="border-[#4F3580] bg-[#1A0F2B] text-white placeholder:text-gray-500"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <label htmlFor="email" className="block text-sm font-medium text-white">
                                  Email Address
                                </label>
                                <Input
                                  id="email"
                                  type="email"
                                  placeholder="Enter your email"
                                  className="border-[#4F3580] bg-[#1A0F2B] text-white placeholder:text-gray-500"
                                  required
                                />
                              </div>
                            </div>

                            <div className="space-y-2">
                              <label htmlFor="subject" className="block text-sm font-medium text-white">
                                Subject
                              </label>
                              <Select>
                                <SelectTrigger className="border-[#4F3580] bg-[#1A0F2B] text-white">
                                  <SelectValue placeholder="Select subject" />
                                </SelectTrigger>
                                <SelectContent className="border-[#4F3580] bg-[#1A0F2B] text-white">
                                  <SelectItem value="account">Account Issues</SelectItem>
                                  <SelectItem value="tournament">Tournament Support</SelectItem>
                                  <SelectItem value="technical">Technical Problems</SelectItem>
                                  <SelectItem value="billing">Billing & Payments</SelectItem>
                                  <SelectItem value="feedback">Feedback & Suggestions</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            <div className="space-y-2">
                              <label htmlFor="message" className="block text-sm font-medium text-white">
                                Message
                              </label>
                              <Textarea
                                id="message"
                                placeholder="Please describe your issue in detail..."
                                className="min-h-[150px] border-[#4F3580] bg-[#1A0F2B] text-white placeholder:text-gray-500"
                                required
                              />
                            </div>

                            <div className="space-y-2">
                              <label htmlFor="attachments" className="block text-sm font-medium text-white">
                                Attachments (Optional)
                              </label>
                              <Input
                                id="attachments"
                                type="file"
                                className="border-[#4F3580] bg-[#1A0F2B] text-white"
                              />
                              <p className="text-xs text-gray-400">
                                You can attach screenshots or files to help us understand your issue better.
                              </p>
                            </div>

                            <div className="pt-4">
                              <Button className="w-full bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                                <Send className="mr-2 h-4 w-4" />
                                Send Message
                              </Button>
                            </div>
                          </form>
                        </div>
                      </div>
                    </div>

                    <div>
                      {/* Support Options */}
                      <div className="mb-6">
                        <h2 className="text-xl font-bold text-white">
                          Support Options
                          <div className="mt-1 h-1 w-12 bg-[#F0C14B]"></div>
                        </h2>
                      </div>

                      <div className="space-y-4">
                        <Card className="border-[#4F3580] bg-[#2D1B4A]">
                          <CardHeader className="pb-2">
                            <div className="flex items-center gap-3">
                              <MessageSquare className="h-5 w-5 text-[#F0C14B]" />
                              <CardTitle className="text-white">Live Chat Support</CardTitle>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="mb-4 text-sm text-gray-300">
                              Chat with our support team in real-time for immediate assistance with your issues.
                            </p>
                            <div className="flex items-center justify-between">
                              <Badge className="bg-green-500 text-white">Available Now</Badge>
                              <Button size="sm" className="bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                                Start Chat
                              </Button>
                            </div>
                          </CardContent>
                        </Card>

                        <Card className="border-[#4F3580] bg-[#2D1B4A]">
                          <CardHeader className="pb-2">
                            <div className="flex items-center gap-3">
                              <HelpCircle className="h-5 w-5 text-[#F0C14B]" />
                              <CardTitle className="text-white">Knowledge Base</CardTitle>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="mb-4 text-sm text-gray-300">
                              Browse our extensive collection of guides, tutorials, and troubleshooting articles.
                            </p>
                            <Button className="w-full bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                              Browse Articles
                            </Button>
                          </CardContent>
                        </Card>

                        <Card className="border-[#4F3580] bg-[#2D1B4A]">
                          <CardHeader className="pb-2">
                            <div className="flex items-center gap-3">
                              <User className="h-5 w-5 text-[#F0C14B]" />
                              <CardTitle className="text-white">Community Forums</CardTitle>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="mb-4 text-sm text-gray-300">
                              Connect with other players to discuss issues, share solutions, and get community support.
                            </p>
                            <Button className="w-full bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                              Visit Forums
                            </Button>
                          </CardContent>
                        </Card>
                      </div>

                      {/* Support Team */}
                      <div className="mt-8 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <h3 className="mb-4 font-bold text-white">Meet Our Support Team</h3>
                        <div className="space-y-4">
                          {supportTeam.map((member, index) => (
                            <div key={index} className="flex items-center gap-3">
                              <Avatar className="h-10 w-10 border border-[#4F3580]">
                                <AvatarFallback className="bg-[#3F2869] text-[#F0C14B]">
                                  {member.name.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium text-white">{member.name}</div>
                                <div className="text-xs text-gray-400">{member.role}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Support Hours */}
                      <div className="mt-6 rounded-xl border border-[#4F3580] bg-[#2D1B4A] p-4">
                        <h3 className="mb-4 font-bold text-white">Support Hours</h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-300">Monday - Friday:</span>
                            <span className="text-white">9:00 AM - 8:00 PM EST</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-300">Saturday:</span>
                            <span className="text-white">10:00 AM - 6:00 PM EST</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-300">Sunday:</span>
                            <span className="text-white">12:00 PM - 5:00 PM EST</span>
                          </div>
                          <div className="mt-4 text-xs text-gray-400">
                            * Live chat support hours. Email support is available 24/7 with responses within 24 hours.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </section>
        </main>
      </div>
    </SidebarProvider>
  )
}

// Helper function to get category icon
function getCategoryIcon(iconName) {
  switch (iconName) {
    case "account":
      return <User className="h-5 w-5 text-[#F0C14B]" />
    case "tournament":
      return <HelpCircle className="h-5 w-5 text-[#F0C14B]" />
    case "technical":
      return <LifeBuoy className="h-5 w-5 text-[#F0C14B]" />
    case "billing":
      return <ShoppingCart className="h-5 w-5 text-[#F0C14B]" />
    default:
      return <FileQuestion className="h-5 w-5 text-[#F0C14B]" />
  }
}

// Sample data for FAQ categories
const faqCategories = [
  {
    name: "Account & Profile",
    description: "Registration, login, and profile settings",
    icon: "account",
  },
  {
    name: "Tournaments & Competitions",
    description: "Rules, registration, and prizes",
    icon: "tournament",
  },
  {
    name: "Technical Issues",
    description: "Platform errors and troubleshooting",
    icon: "technical",
  },
  {
    name: "Billing & Payments",
    description: "Purchases, refunds, and subscriptions",
    icon: "billing",
  },
  {
    name: "Community Guidelines",
    description: "Rules, moderation, and reporting",
    icon: "community",
  },
]

// Sample data for account FAQs
const accountFaqs = [
  {
    question: "How do I create an account?",
    answer:
      "To create an account, click on the 'Sign Up' button in the top right corner of the homepage. Fill in your details including username, email, and password. Verify your email address through the confirmation link sent to your inbox, and your account will be ready to use.",
  },
  {
    question: "I forgot my password. How can I reset it?",
    answer:
      "Click on the 'Sign In' button and then select 'Forgot Password'. Enter the email address associated with your account, and we'll send you a password reset link. Follow the instructions in the email to create a new password.",
  },
  {
    question: "How do I change my username or profile picture?",
    answer:
      "Go to your profile by clicking on your avatar in the top right corner and select 'Profile Settings'. From there, you can edit your username, profile picture, and other account details. Remember to save your changes before exiting.",
  },
  {
    question: "Can I link my gaming accounts to my Battlefy profile?",
    answer:
      "Yes, you can link your gaming accounts from platforms like Steam, Epic Games, Riot Games, and more. Go to 'Profile Settings' and select the 'Linked Accounts' tab. Follow the instructions to authenticate and connect your gaming accounts.",
  },
  {
    question: "How do I delete my account?",
    answer:
      "To delete your account, go to 'Profile Settings' and scroll to the bottom where you'll find the 'Delete Account' option. Please note that this action is permanent and will remove all your data from our platform, including tournament history and achievements.",
  },
]

// Sample data for tournament FAQs
const tournamentFaqs = [
  {
    question: "How do I register for a tournament?",
    answer:
      "Browse available tournaments on the Tournaments page. Click on the tournament you're interested in and select 'Register'. Follow the instructions to complete registration, which may include team formation, entry fee payment (if applicable), and agreeing to tournament rules.",
  },
  {
    question: "What happens if I miss my match time?",
    answer:
      "If you miss your scheduled match time, you may be given a default loss depending on the tournament rules. Some tournaments allow for a grace period (usually 10-15 minutes). Always check the specific tournament rules regarding no-shows and try to communicate with tournament admins if you anticipate any delays.",
  },
  {
    question: "How are tournament prizes distributed?",
    answer:
      "Prize distribution varies by tournament. Cash prizes are typically paid out within 30 days of tournament completion via PayPal, bank transfer, or other specified methods. In-game items or points are usually credited to your account within 7 days. The exact distribution method will be outlined in the tournament details.",
  },
  {
    question: "Can I create my own tournament?",
    answer:
      "Yes, you can create your own tournament by going to the 'Create Tournament' section. You'll need to specify details such as game, format, rules, schedule, and prizes (if any). You can make it public or private, and invite specific players or teams to participate.",
  },
  {
    question: "What should I do if I encounter a cheater during a tournament?",
    answer:
      "If you suspect someone is cheating, gather evidence (screenshots, recordings) and report it immediately to the tournament admin using the in-platform reporting system. You can also use our dedicated 'Report a Cheater' form in the Support section with as much detail as possible.",
  },
]

// Sample data for technical FAQs
const technicalFaqs = [
  {
    question: "The platform is running slowly or crashing. What can I do?",
    answer:
      "First, try clearing your browser cache and cookies. Make sure you're using a supported browser (Chrome, Firefox, Edge, or Safari) and it's updated to the latest version. If problems persist, try using a different browser or device. If the issue continues, please contact our support team with details about your device, browser, and when the problem occurs.",
  },
  {
    question: "I'm having issues with the voice chat during tournaments. How can I fix this?",
    answer:
      "Check your microphone and speaker settings in your device settings and browser permissions. Make sure you've granted the necessary permissions for our site to access your microphone. Try refreshing the page or using a different browser. If you're using a VPN, try disabling it as it can sometimes interfere with voice communications.",
  },
  {
    question: "The tournament bracket isn't updating correctly. What should I do?",
    answer:
      "First, refresh your page as the bracket may need to update. If you've reported a match result and it's not reflecting, check if both teams have reported the same result. In case of a dispute, contact the tournament admin. If you're an admin and having issues with bracket updates, please contact our technical support team.",
  },
  {
    question: "How do I optimize my streaming settings for tournaments?",
    answer:
      "For optimal streaming during tournaments, we recommend using OBS or Streamlabs OBS with the following settings: 720p resolution at 60fps, bitrate between 3000-6000 kbps depending on your internet connection, and the x264 encoder with 'faster' preset. Make sure to test your stream before the tournament starts to ensure everything is working properly.",
  },
  {
    question: "The match check-in button isn't working. How can I check in?",
    answer:
      "If the check-in button isn't working, first try refreshing the page. Make sure you're logged in with the correct account that's registered for the tournament. If the issue persists, try using a different browser or device. As a last resort, contact the tournament admin directly to manually check you in.",
  },
]

// Sample data for popular help articles
const popularHelpArticles = [
  {
    title: "Setting Up Two-Factor Authentication",
    category: "Account Security",
    readTime: "3 min read",
    excerpt:
      "Learn how to secure your account with two-factor authentication to protect your tournament winnings and personal information.",
  },
  {
    title: "Tournament Check-in Process Explained",
    category: "Tournaments",
    readTime: "4 min read",
    excerpt:
      "A step-by-step guide to the tournament check-in process, including timing, requirements, and troubleshooting common issues.",
  },
  {
    title: "Optimizing Your Game Performance",
    category: "Technical",
    readTime: "6 min read",
    excerpt:
      "Tips and tricks to improve your game performance, reduce lag, and ensure smooth gameplay during competitive matches.",
  },
  {
    title: "Understanding Tournament Formats",
    category: "Tournaments",
    readTime: "5 min read",
    excerpt:
      "A comprehensive guide to different tournament formats including single elimination, double elimination, round robin, and Swiss.",
  },
]

// Sample data for support team
const supportTeam = [
  {
    name: "Alex Johnson",
    role: "Head of Player Support",
  },
  {
    name: "Sarah Williams",
    role: "Technical Support Specialist",
  },
  {
    name: "Mike Chen",
    role: "Tournament Support Lead",
  },
  {
    name: "Emma Davis",
    role: "Community Manager",
  },
]
