import Link from "next/link"
import {
  CreditCard,
  Zap,
  Tag,
  ShoppingCart,
  ChevronRight,
  Star,
  Gift,
  Gamepad2,
  ArrowRight,
  ShieldCheck,
  HelpCircle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function StorePage() {
  return (
    <main className="relative min-h-screen bg-[#1A0F2B]">
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto w-full max-w-5xl px-6">
            <div className="text-5xl md:text-7xl font-extrabold tracking-widest text-white drop-shadow-[0_0_20px_rgba(240,193,75,0.35)]">
              COMING SOON
            </div>
            <p className="mt-4 text-lg md:text-2xl text-[#F0C14B] opacity-90">Store launching soon. Stay tuned!</p>
          </div>
        </div>
      </div>
      <div className="blur-sm select-none pointer-events-none">
      {/* Store Header */}
      <div className="relative bg-gradient-to-r from-[#1A0F2B] via-[#3F2869] to-[#1A0F2B] py-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(circle, #F0C14B 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            ></div>
          </div>
        </div>

        <div className="container relative z-10 mx-auto px-4">
          <div className="mb-2 flex items-center gap-2 text-sm text-gray-300">
            <Link href="/" className="hover:text-[#F0C14B]">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">Store</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="mb-2 text-4xl font-bold text-white">
                BATTLEFY <span className="text-[#F0C14B]">STORE</span>
              </h1>
              <p className="max-w-2xl text-gray-300">
                Gear up with exclusive merchandise, gift cards, and in-platform currency to enhance your gaming
                experience.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-3 md:mt-0">
              <Link href="/support">
                <Button
                  variant="outline"
                  className="border-[#4F3580] bg-[#2D1B4A] text-white hover:bg-[#3F2869] hover:text-[#F0C14B]"
                >
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Support
                </Button>
              </Link>
              <Button className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Cart (0)
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Store Navigation */}
      <div className="border-b border-[#4F3580] bg-[#2D1B4A]">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-transparent">
              <TabsTrigger
                value="all"
                className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
              >
                All
              </TabsTrigger>
              <TabsTrigger
                value="gift-cards"
                className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
              >
                Gift Cards
              </TabsTrigger>
              <TabsTrigger
                value="discounts"
                className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
              >
                Discounts
              </TabsTrigger>
              <TabsTrigger
                value="gaming"
                className="data-[state=active]:bg-[#3F2869] data-[state=active]:text-[#F0C14B] data-[state=active]:shadow-none"
              >
                Gaming Items
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
              {/* All store content will be shown here */}
              <div className="py-8">
                {/* Gift Cards & Load Points Section */}
                <section className="mb-12">
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">Gift Cards & Load Points</h2>
                    <Link href="#" className="flex items-center text-sm text-[#F0C14B] hover:underline">
                      View all <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {giftCards.map((card, index) => (
                      <Card
                        key={index}
                        className="overflow-hidden border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                      >
                        <div className="relative h-40 bg-gradient-to-r from-[#3F2869] to-[#1A0F2B]">
                          <div className="absolute inset-0 flex items-center justify-center">
                            {card.icon === "gift" ? (
                              <Gift className="h-16 w-16 text-[#F0C14B]" />
                            ) : (
                              <Zap className="h-16 w-16 text-[#F0C14B]" />
                            )}
                          </div>
                          {card.popular && (
                            <Badge className="absolute right-2 top-2 bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                              Popular
                            </Badge>
                          )}
                        </div>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-white">{card.title}</CardTitle>
                          <CardDescription className="text-gray-400">{card.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold text-[#F0C14B]">${card.price}</div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                          <Button className="w-full bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">Add to Cart</Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </section>

                {/* Member Discounts Section */}
                <section className="mb-12">
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">Special Member Discounts</h2>
                    <Link href="#" className="flex items-center text-sm text-[#F0C14B] hover:underline">
                      View all <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>

                  <div className="grid gap-6 md:grid-cols-3">
                    {memberDiscounts.map((discount, index) => (
                      <Card
                        key={index}
                        className="overflow-hidden border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                      >
                        <div className="relative h-24 bg-gradient-to-r from-[#3F2869] to-[#1A0F2B] p-4">
                          <div className="absolute right-4 top-4">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F0C14B]/20 text-2xl font-bold text-[#F0C14B]">
                              {discount.discount}
                            </div>
                          </div>
                          <div>
                            <Badge className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">{discount.type}</Badge>
                            <h3 className="mt-1 text-lg font-bold text-white">{discount.title}</h3>
                          </div>
                        </div>
                        <CardContent className="pt-4">
                          <p className="mb-4 text-sm text-gray-300">{discount.description}</p>
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <ShieldCheck className="h-4 w-4 text-[#F0C14B]" />
                            <span>Requires {discount.membershipLevel} membership</span>
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Button className="w-full bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                            Claim Discount
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </section>

                {/* Gaming Items Section */}
                <section>
                  <div className="mb-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-white">Gaming Items</h2>
                    <Link href="#" className="flex items-center text-sm text-[#F0C14B] hover:underline">
                      View all <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {gamingItems.map((item, index) => (
                      <Card
                        key={index}
                        className="overflow-hidden border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                      >
                        <div className="relative h-48 bg-[#1A0F2B]">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="h-32 w-32 rounded-lg bg-[#3F2869] p-2">
                              <div className="flex h-full w-full items-center justify-center rounded bg-[#2D1B4A]">
                                <Gamepad2 className="h-16 w-16 text-[#F0C14B]" />
                              </div>
                            </div>
                          </div>
                          {item.sale && (
                            <Badge className="absolute left-2 top-2 bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                              SALE
                            </Badge>
                          )}
                          {item.new && (
                            <Badge className="absolute right-2 top-2 bg-[#4F3580] text-white hover:bg-[#3F2869]">
                              NEW
                            </Badge>
                          )}
                        </div>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-white">{item.title}</CardTitle>
                            <div className="flex">
                              {[...Array(item.rating)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-[#F0C14B] text-[#F0C14B]" />
                              ))}
                            </div>
                          </div>
                          <CardDescription className="text-gray-400">{item.category}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-2">
                            <div className="text-2xl font-bold text-[#F0C14B]">${item.price}</div>
                            {item.originalPrice && (
                              <div className="text-sm text-gray-400 line-through">${item.originalPrice}</div>
                            )}
                          </div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                          <Button className="w-full bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">Add to Cart</Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </section>
              </div>
            </TabsContent>

            <TabsContent value="gift-cards" className="mt-0">
              <div className="py-8">
                <section>
                  <h2 className="mb-6 text-2xl font-bold text-white">Gift Cards & Load Points</h2>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {giftCards.map((card, index) => (
                      <Card
                        key={index}
                        className="overflow-hidden border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                      >
                        <div className="relative h-40 bg-gradient-to-r from-[#3F2869] to-[#1A0F2B]">
                          <div className="absolute inset-0 flex items-center justify-center">
                            {card.icon === "gift" ? (
                              <Gift className="h-16 w-16 text-[#F0C14B]" />
                            ) : (
                              <Zap className="h-16 w-16 text-[#F0C14B]" />
                            )}
                          </div>
                          {card.popular && (
                            <Badge className="absolute right-2 top-2 bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                              Popular
                            </Badge>
                          )}
                        </div>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-white">{card.title}</CardTitle>
                          <CardDescription className="text-gray-400">{card.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="text-2xl font-bold text-[#F0C14B]">${card.price}</div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                          <Button className="w-full bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">Add to Cart</Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </section>
              </div>
            </TabsContent>

            <TabsContent value="discounts" className="mt-0">
              <div className="py-8">
                <section>
                  <h2 className="mb-6 text-2xl font-bold text-white">Special Member Discounts</h2>
                  <div className="grid gap-6 md:grid-cols-3">
                    {memberDiscounts.map((discount, index) => (
                      <Card
                        key={index}
                        className="overflow-hidden border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                      >
                        <div className="relative h-24 bg-gradient-to-r from-[#3F2869] to-[#1A0F2B] p-4">
                          <div className="absolute right-4 top-4">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F0C14B]/20 text-2xl font-bold text-[#F0C14B]">
                              {discount.discount}
                            </div>
                          </div>
                          <div>
                            <Badge className="bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">{discount.type}</Badge>
                            <h3 className="mt-1 text-lg font-bold text-white">{discount.title}</h3>
                          </div>
                        </div>
                        <CardContent className="pt-4">
                          <p className="mb-4 text-sm text-gray-300">{discount.description}</p>
                          <div className="flex items-center gap-2 text-sm text-gray-400">
                            <ShieldCheck className="h-4 w-4 text-[#F0C14B]" />
                            <span>Requires {discount.membershipLevel} membership</span>
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Button className="w-full bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">
                            Claim Discount
                          </Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </section>
              </div>
            </TabsContent>

            <TabsContent value="gaming" className="mt-0">
              <div className="py-8">
                <section>
                  <h2 className="mb-6 text-2xl font-bold text-white">Gaming Items</h2>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {gamingItems.map((item, index) => (
                      <Card
                        key={index}
                        className="overflow-hidden border-[#4F3580] bg-[#2D1B4A] transition-all duration-300 hover:border-[#F0C14B] hover:shadow-[0_0_15px_rgba(240,193,75,0.2)]"
                      >
                        <div className="relative h-48 bg-[#1A0F2B]">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="h-32 w-32 rounded-lg bg-[#3F2869] p-2">
                              <div className="flex h-full w-full items-center justify-center rounded bg-[#2D1B4A]">
                                <Gamepad2 className="h-16 w-16 text-[#F0C14B]" />
                              </div>
                            </div>
                          </div>
                          {item.sale && (
                            <Badge className="absolute left-2 top-2 bg-[#F0C14B] text-[#1A0F2B] hover:bg-[#FFD166]">
                              SALE
                            </Badge>
                          )}
                          {item.new && (
                            <Badge className="absolute right-2 top-2 bg-[#4F3580] text-white hover:bg-[#3F2869]">
                              NEW
                            </Badge>
                          )}
                        </div>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-white">{item.title}</CardTitle>
                            <div className="flex">
                              {[...Array(item.rating)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-[#F0C14B] text-[#F0C14B]" />
                              ))}
                            </div>
                          </div>
                          <CardDescription className="text-gray-400">{item.category}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-2">
                            <div className="text-2xl font-bold text-[#F0C14B]">${item.price}</div>
                            {item.originalPrice && (
                              <div className="text-sm text-gray-400 line-through">${item.originalPrice}</div>
                            )}
                          </div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                          <Button className="w-full bg-[#3F2869] text-[#F0C14B] hover:bg-[#4F3580]">Add to Cart</Button>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </section>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Store Footer */}
      <div className="border-t border-[#4F3580] bg-[#1A0F2B] py-8">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg bg-[#2D1B4A] p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#3F2869]">
                <CreditCard className="h-6 w-6 text-[#F0C14B]" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">Secure Payments</h3>
              <p className="text-sm text-gray-300">
                All transactions are processed securely with industry-standard encryption.
              </p>
            </div>

            <div className="rounded-lg bg-[#2D1B4A] p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#3F2869]">
                <Zap className="h-6 w-6 text-[#F0C14B]" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">Instant Delivery</h3>
              <p className="text-sm text-gray-300">
                Digital items are delivered instantly to your account after purchase.
              </p>
            </div>

            <div className="rounded-lg bg-[#2D1B4A] p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#3F2869]">
                <Tag className="h-6 w-6 text-[#F0C14B]" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">Member Pricing</h3>
              <p className="text-sm text-gray-300">Premium members receive exclusive discounts on all store items.</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </main>
  )
}

// Sample data for the store
const giftCards = [
  {
    title: "$25 Gift Card",
    description: "Perfect for gifting to friends and family",
    price: 25,
    icon: "gift",
    popular: false,
  },
  {
    title: "$50 Gift Card",
    description: "The most popular gift option",
    price: 50,
    icon: "gift",
    popular: true,
  },
  {
    title: "1000 Battle Points",
    description: "Use for tournament entries and in-game items",
    price: 9.99,
    icon: "points",
    popular: false,
  },
  {
    title: "5000 Battle Points",
    description: "Best value for serious gamers",
    price: 39.99,
    icon: "points",
    popular: true,
  },
]

const memberDiscounts = [
  {
    title: "Tournament Entry Discount",
    description: "Get 20% off all premium tournament entry fees for the next 30 days.",
    discount: "20%",
    type: "Premium",
    membershipLevel: "Premium",
  },
  {
    title: "Battle Points Bundle",
    description: "Buy 5000 Battle Points and get an additional 1000 points free.",
    discount: "+1K",
    type: "Special",
    membershipLevel: "Standard",
  },
  {
    title: "Pro Gaming Gear",
    description: "Exclusive 15% discount on all gaming peripherals in our store.",
    discount: "15%",
    type: "Elite",
    membershipLevel: "Elite",
  },
]

const gamingItems = [
  {
    title: "Pro Gaming Headset",
    category: "Peripherals",
    price: 89.99,
    originalPrice: 129.99,
    rating: 5,
    sale: true,
    new: false,
  },
  {
    title: "Mechanical Keyboard",
    category: "Peripherals",
    price: 149.99,
    originalPrice: null,
    rating: 4,
    sale: false,
    new: true,
  },
  {
    title: "Gaming Mouse",
    category: "Peripherals",
    price: 59.99,
    originalPrice: 79.99,
    rating: 4,
    sale: true,
    new: false,
  },
  {
    title: "Team Jersey",
    category: "Apparel",
    price: 49.99,
    originalPrice: null,
    rating: 5,
    sale: false,
    new: false,
  },
]
