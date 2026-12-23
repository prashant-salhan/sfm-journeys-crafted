import { useState, useTransition, useMemo, useRef, useEffect, useCallback } from "react";
import {
  Sparkles,
  MapPin,
  Calendar,
  Check,
  ArrowRight,
  MessageCircle,
  Star,
  Clock,
  Award,
  Users,
  Building,
  X,
  Plane,
  Globe,
  Linkedin,
  Instagram,
  Facebook,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { CurrencyProvider, useCurrency } from "@/context/CurrencyContext";
import { AuthProvider } from "@/context/AuthContext";
import { Navbar } from "@/components/Navbar";
import { SearchBox } from "@/components/SearchBox";
import { InlineEnquiryForm } from "@/components/InlineEnquiryForm";
import { ItineraryModal } from "@/components/ItineraryModal";
import { CircularSocialMenu } from "@/components/CircularSocialMenu";
import { FloatingEventsWidget } from "@/components/FloatingEventsWidget";
import { AuthModal } from "@/components/AuthModal";
import { DeepJourneysHero } from "@/components/DeepJourneysHero";
import { SingaporeItineraryPage } from "@/routes/singapore-itinerary";
import { VietnamItineraryPage } from "@/routes/vietnam-itinerary";
import { ThailandItineraryPage } from "@/routes/thailand-itinerary";
import { EuropeItineraryPage } from "@/routes/europe-itinerary";
import { JapanItineraryPage } from "@/routes/japan-itinerary";
import { BaliItineraryPage } from "@/routes/bali-itinerary";
import { MalaysiaItineraryPage } from "@/routes/malaysia-itinerary";
import { SingaporeCruiseItineraryPage } from "@/routes/singapore-cruise-itinerary";
import { AboutPage } from "@/routes/about";
import { ContactUsPage } from "@/routes/contact-us";
import { PrivacyPolicyPage } from "@/routes/privacy-policy";
import { ThankYouPage } from "@/routes/thank-you";
import { AdminEnquiriesPage } from "@/routes/admin-enquiries";
import { RegisterPage } from "@/routes/register";
import { LoginPage } from "@/routes/login";
import { UserPanelPage } from "@/routes/user-panel";
import {
  RegionsSection,
  TestimonialsSection,
  TravelEssentialsSection,
  FaqSection,
  WhyChooseUsSection,
  FooterSection,
  type IndiaPackage,
} from "@/components/Sections";
import { JourneyInFramesSection } from "@/components/JourneyInFramesSection";
import { VisitOfficeSection } from "@/components/VisitOfficeSection";

import sfmHero from "@/assets/sfm-hero.jpg";
import sfmKashmir from "@/assets/sfm-kashmir.jpg";
import sfmKerala from "@/assets/sfm-kerala.jpg";
import sfmRajasthan from "@/assets/sfm-rajasthan.jpg";
import sfmGoa from "@/assets/sfm-goa.jpg";
import sfmManali from "@/assets/sfm-manali.jpg";
import sfmDubai from "@/assets/sfm-dubai.jpg";

import baliHeroPic from "@/assets/bali/hero-1.jpg";
import vietnamHeroPic from "@/assets/vietnam/hero-1.webp";
import europeHeroPic from "@/assets/europe/europe-eiffel-blossom-hd.jpg";
import malaysiaHeroPic from "@/assets/malaysia/hero-1.jpeg";
import thailandHeroPic from "@/assets/thailand/hero-1.avif";
import singaporeHeroPic from "@/assets/singapore-cruise/singapore-cruise-sunset-hd.jpg";
import singaporeCruiseHeroPic from "@/assets/singapore-cruise/singapore-gardens-twilight-hd.jpg";
import japanHeroPic from "@/assets/japan/hero-1.jpg";

export const FEATURED_PACKAGES: IndiaPackage[] = [
  {
    id: "kashmir-paradise",
    title: "Kashmir Paradise: Srinagar, Gulmarg & Pahalgam",
    category: "Himalayas & Snow",
    duration: "6 Days / 5 Nights",
    description: "Shikara ride on Dal Lake, luxury houseboats, Gondola cable car ride in Gulmarg snow, and Pahalgam valley.",
    priceInr: 14999,
    image: sfmKashmir,
    badge: "Bestseller",
    rating: 4.9,
    reviewsCount: 340,
    inclusions: ["Luxury Houseboat & 4★ Hotel", "Daily Breakfast & Dinner", "Gulmarg Gondola Tickets", "Private Cab & Driver"],
    itinerary: [
      { day: 1, title: "Arrival Srinagar & Shikara Sunset", desc: "Traditional welcome at Srinagar airport. Check-in to luxury houseboat on Dal Lake and enjoy evening Shikara ride." },
      { day: 2, title: "Srinagar to Gulmarg Snow Resort", desc: "Drive to Gulmarg. Take Phase 1 & 2 Gondola ride up to 14,000 ft for panoramic snow views." },
      { day: 3, title: "Gulmarg to Pahalgam Valley of Shepherds", desc: "Scenic drive along Lidder river, visit saffron fields and Betaab Valley." },
      { day: 4, title: "Pahalgam Aru Valley & Baisaran Excursion", desc: "Explore Mini-Switzerland (Baisaran) on horseback and local sightseeing." },
      { day: 5, title: "Pahalgam back to Srinagar Mughal Gardens", desc: "Visit Shalimar & Nishat Bagh, local handicrafts shopping." },
      { day: 6, title: "Srinagar Airport Departure", desc: "Breakfast and transfer to Srinagar Airport with unforgettable Kashmir memories." },
    ],
  },
  {
    id: "kerala-backwaters",
    title: "Kerala Emerald: Munnar, Thekkady & Houseboat",
    category: "Tropics & Backwaters",
    duration: "5 Days / 4 Nights",
    description: "Tea gardens in Munnar, spice plantations in Thekkady, and overnight private houseboat cruise in Alleppey.",
    priceInr: 12999,
    image: sfmKerala,
    badge: "Top Rated",
    rating: 5.0,
    reviewsCount: 280,
    inclusions: ["Private Deluxe Houseboat", "Munnar Tea Villa", "Spice Plantation Tour", "All Houseboat Meals Included"],
    itinerary: [
      { day: 1, title: "Cochin Arrival to Munnar Hill Station", desc: "Pickup from Cochin, visit Cheeyappara waterfalls on drive to Munnar tea estates." },
      { day: 2, title: "Munnar Tea Gardens & Eravikulam National Park", desc: "Visit Tea Museum, Mattupetty Dam, and spot Nilgiri Tahr." },
      { day: 3, title: "Munnar to Thekkady Wildlife Sanctuary", desc: "Drive through spice hills, boat safari in Periyar Lake, and Kathakali cultural show." },
      { day: 4, title: "Thekkady to Alleppey Houseboat Cruise", desc: "Board private houseboat in Alleppey backwaters. Enjoy freshly prepared Keralan meals." },
      { day: 5, title: "Alleppey to Cochin Departure", desc: "Disembark houseboat, visit Fort Kochi Chinese fishing nets, drop at Cochin airport." },
    ],
  },
  {
    id: "royal-rajasthan",
    title: "Royal Rajasthan: Jaipur, Udaipur & Jaisalmer",
    category: "Heritage & Deserts",
    duration: "7 Days / 6 Nights",
    description: "Amer Fort in Jaipur, City Palace in Udaipur, and Thar desert camel safari glamping under the stars.",
    priceInr: 18999,
    image: sfmRajasthan,
    badge: "Royal Heritage",
    rating: 4.9,
    reviewsCount: 410,
    inclusions: ["Heritage Palace Stays", "Thar Desert Tent & Folk Dance", "Elephant Ride at Amer Fort", "Buffet Breakfasts"],
    itinerary: [
      { day: 1, title: "Arrival Jaipur - Pink City", desc: "Check-in hotel, evening visit to Birla Temple and Chokhi Dhani ethnic village." },
      { day: 2, title: "Jaipur Forts & Palaces", desc: "Visit Amer Fort, Hawa Mahal, Jal Mahal, and Jantar Mantar observatory." },
      { day: 3, title: "Jaipur to Jodhpur Blue City", desc: "Drive to Jodhpur, visit grand Mehrangarh Fort and Jaswant Thada." },
      { day: 4, title: "Jodhpur to Jaisalmer Desert Camp", desc: "Head to Thar Desert. Sunset camel ride, Rajasthani folk dance, and luxury tent night." },
      { day: 5, title: "Jaisalmer Golden Fort to Udaipur", desc: "Explore Golden Fort and Patwon Ki Haveli, drive towards Udaipur Lake City." },
      { day: 6, title: "Udaipur Lake City & Boat Ride", desc: "Visit City Palace, Saheliyon Ki Bari, and romantic sunset boat ride on Lake Pichola." },
      { day: 7, title: "Udaipur Departure", desc: "Breakfast and drop at Udaipur Airport / Railway station." },
    ],
  },
  {
    id: "goa-beach-bliss",
    title: "Goa Sun & Beach Bliss Holiday",
    category: "Beaches & Nightlife",
    duration: "4 Days / 3 Nights",
    description: "Baga & Calangute beaches, Mandovi River cruise, Dudhsagar waterfall jeep safari, and water sports.",
    priceInr: 9999,
    image: sfmGoa,
    badge: "Fun & Leisure",
    rating: 4.8,
    reviewsCount: 195,
    inclusions: ["Beach Resort Stay", "Mandovi Sunset Cruise", "South & North Goa Sightseeing", "Airport Pickup & Drop"],
    itinerary: [
      { day: 1, title: "Goa Arrival & Beach Sunset", desc: "Warm welcome at Goa airport/station. Check-in to resort and relax at Baga Beach." },
      { day: 2, title: "North Goa Beaches & Water Sports", desc: "Visit Calangute, Anjuna, Aguada Fort, and enjoy water sports at Vagator." },
      { day: 3, title: "South Goa Heritage & River Cruise", desc: "Old Goa churches (Basilica of Bom Jesus), Mangueshi Temple, and Mandovi river cruise." },
      { day: 4, title: "Goa Departure", desc: "Breakfast, local souvenir shopping, and transfer to airport/station." },
    ],
  },
  {
    id: "manali-snow-escape",
    title: "Manali & Solang Valley Snow Escape",
    category: "Himalayas & Adventure",
    duration: "5 Days / 4 Nights",
    description: "Solang Valley adventure sports, Atal Tunnel, Rohtang Pass snow point, and Mall Road shopping.",
    priceInr: 11999,
    image: sfmManali,
    badge: "Popular",
    rating: 4.9,
    reviewsCount: 220,
    inclusions: ["3★ Hill Resort Stay", "Atal Tunnel Excursion", "Solang Adventure Tour", "Volvo Bus / Cab Transfer"],
    itinerary: [
      { day: 1, title: "Arrival Manali & Local Sightseeing", desc: "Check-in hotel, visit Hadimba Temple, Vashisht hot springs, and Mall Road." },
      { day: 2, title: "Solang Valley & Snow Point", desc: "Excursion to Solang Valley for paragliding, skiing, and snow activities." },
      { day: 3, title: "Atal Tunnel & Sissu Valley Drive", desc: "Drive through historic Atal Tunnel to Lahaul valley, waterfalls & snow bridges." },
      { day: 4, title: "Manali to Kasol & Manikaran Sahib", desc: "Day trip to Parvati Valley, Kasol cafe culture, and hot springs at Manikaran." },
      { day: 5, title: "Manali Departure", desc: "Breakfast, check-out and return journey home with mountain memories." },
    ],
  },
  {
    id: "singapore-complete-experience",
    title: "Complete Singapore Experience",
    category: "International & Luxury",
    duration: "5 Days / 4 Nights",
    description: "Night Safari with tram ride, Sentosa Island cable car & Oceanarium, full day Universal Studios, and Gardens by the Bay & Sands SkyPark.",
    priceInr: 44999,
    image: singaporeHeroPic,
    badge: "Singapore Special",
    detailsUrl: "/singapore-itinerary",
    rating: 4.9,
    reviewsCount: 320,
    inclusions: [
      "4★ Hotel & Return Flights",
      "Daily Breakfast Included",
      "Night Safari & Sentosa Cable Car",
      "Universal Studios & Sands SkyPark"
    ],
    itinerary: [
      { day: 1, title: "Welcome to Singapore & Night Safari", desc: "Arrive at Changi Airport, private transfer to hotel. In the evening, explore the famous Night Safari with tram ride." },
      { day: 2, title: "Singapore City Tour & Sentosa Island", desc: "Merlion Park, city sights, Sentosa cable car, Oceanarium, 5-in-1 combo & Wings of Time show." },
      { day: 3, title: "Universal Studios Singapore", desc: "Full day at Universal Studios theme park with thrilling rides & character meet-and-greets." },
      { day: 4, title: "Gardens by the Bay & Sands SkyPark", desc: "Flower Dome, Cloud Forest conservatory, and 360-degree views from Sands SkyPark." },
      { day: 5, title: "Goodbye Singapore", desc: "Breakfast, hotel checkout, and private airport transfer for return flight." }
    ]
  },
  {
    id: "singapore-genting-dream-cruise",
    title: "Singapore + Genting Dream Cruise",
    category: "International & Luxury",
    duration: "7 Days / 6 Nights",
    description: "4 Nights 4-Star Singapore hotel + 2 Nights Genting Dream Cruise. Includes return flights, visa, Night Safari, Sentosa Island, Universal Studios, Gardens by the Bay & MBS Observation Deck.",
    priceInr: 124000,
    image: singaporeCruiseHeroPic,
    badge: "Singapore + Cruise",
    detailsUrl: "/singapore-cruise-itinerary",
    rating: 4.9,
    reviewsCount: 390,
    inclusions: [
      "Return Flights & 4★ Hotel Stay",
      "02 Nights Genting Dream Cruise",
      "Universal Studios & Sentosa Pass",
      "Night Safari, Gardens & MBS Deck"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Singapore | Night Safari", desc: "Changi Airport pickup, 4★ hotel check-in, and evening Night Safari with unlimited tram ride." },
      { day: 2, title: "Sentosa Island Full-Day Experience", desc: "One-way cable car, Madame Tussauds, Images of Singapore & Wings of Time night show." },
      { day: 3, title: "Universal Studios Singapore", desc: "Full-day admission ticket to Universal Studios theme park." },
      { day: 4, title: "Singapore City Tour & Gardens by the Bay", desc: "Cloud Forest, Flower Dome, and Marina Bay Sands Observation Deck." },
      { day: 5, title: "Embark Genting Dream Cruise", desc: "Transfer to Singapore Cruise Port and embark Genting Dream luxury cruise." },
      { day: 6, title: "Genting Dream Cruise Day at Sea", desc: "Full day enjoying onboard pools, entertainment shows & dining." },
      { day: 7, title: "Cruise Disembarkation & Departure", desc: "Disembark and transfer to Changi Airport for your return flight." }
    ]
  },
  {
    id: "wonders-of-japan",
    title: "Wonders of Japan Experience",
    category: "International & Luxury",
    duration: "7 Days / 6 Nights",
    description: "Explore Tokyo Skytree, Mount Fuji 5th Station, Lake Ashi Cruise, Kyoto Fushimi Inari Shrine, Arashiyama Bamboo Grove & JR Shinkansen Bullet Train with return flights.",
    priceInr: 149999,
    image: japanHeroPic,
    badge: "Japan Special",
    detailsUrl: "/japan-itinerary",
    rating: 4.9,
    reviewsCount: 310,
    inclusions: [
      "06 Nights 4★ Tokyo & Kyoto Hotels",
      "Return Flights & Shinkansen Pass",
      "Mount Fuji & Hakone Lake Cruise",
      "Tokyo Skytree & Kyoto Shrine Tours"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Tokyo & Shinjuku Neon Night", desc: "Airport pickup and transfer to 4★ Tokyo hotel; evening walk around Shinjuku." },
      { day: 2, title: "Tokyo Highlights, Asakusa & Skytree", desc: "Senso-ji Temple, Shibuya Crossing & Tokyo Skytree observation deck." },
      { day: 3, title: "Mount Fuji 5th Station & Lake Ashi Cruise", desc: "Mt. Fuji scenic views, Hakone Ropeway cable car & Lake Ashi sightseeing boat." },
      { day: 4, title: "JR Shinkansen Bullet Train to Kyoto", desc: "High-speed Shinkansen rail transfer to Kyoto and Gion heritage district walk." },
      { day: 5, title: "Fushimi Inari Shrine & Arashiyama Bamboo", desc: "Thousands of crimson torii gates, Golden Pavilion (Kinkaku-ji) & Bamboo Grove." },
      { day: 6, title: "Nara Deer Park & Osaka Evening", desc: "Todai-ji Temple in Nara and evening food trail at Dotonbori, Osaka." },
      { day: 7, title: "Departure from Osaka / Tokyo", desc: "Breakfast and private airport transfer for your flight home." }
    ]
  },
  {
    id: "bali-escape",
    title: "Bali Escape",
    category: "International & Luxury",
    duration: "7 Days / 6 Nights",
    description: "4N Kuta Central Park Hotel + 2N Ubud Private Pool Villa with Flights Included, Water Sports, Uluwatu Kecak Dance, Nusa Penida, Candlelight Dinner, ATV Quad & Cretya Swings.",
    priceInr: 88000,
    image: baliHeroPic,
    badge: "Flights Included",
    detailsUrl: "/bali-itinerary",
    rating: 4.9,
    reviewsCount: 410,
    inclusions: [
      "Flights Included & 4★ Hotel",
      "2N Ubud Private Pool Villa",
      "Nusa Penida & Water Sports",
      "ATV Quad Biking & Cretya Swings",
      "Floating Breakfast & Candlelight Dinner"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Bali | Hotel Transfer", desc: "Meet & greet at Bali Airport, transfer to 4★ hotel in Kuta/Seminyak." },
      { day: 2, title: "Water Sports | Uluwatu Temple | Kecak Dance", desc: "Banana boat, jet ski, couple parasailing, cliffside Uluwatu Temple & sunset Kecak dance show." },
      { day: 3, title: "Nusa Penida Island Tour | Candlelight Dinner", desc: "Fast boat to Nusa Penida, Kelingking Beach, Broken Beach, snorkeling, canoeing & romantic candlelight dinner." },
      { day: 4, title: "ATV Quad Biking | Alas Harum / Cretya", desc: "90-minute ATV quad biking adventure, Alas Harum / Cretya, Angel Swing, Bed Swing & Sky Bike." },
      { day: 5, title: "Kintamani Tour | Waterfall | Rice Terraces | Ubud Transfer", desc: "Kintamani viewpoint, coffee plantation, waterfall, rice terraces, and check-in to Ubud Private Pool Villa." },
      { day: 6, title: "Leisure Day in Ubud | Floating Breakfast", desc: "Iconic floating breakfast in your private pool villa and leisure time to explore Ubud." },
      { day: 7, title: "Departure from Bali", desc: "Villa check-out and transfer to Bali International Airport for flight departure." }
    ]
  },
  {
    id: "vietnam-amazing-tour",
    title: "Amazing Vietnam North-to-South",
    category: "International & Luxury",
    duration: "10 Days / 9 Nights",
    description: "North-to-South Vietnam tour: Hanoi Train Street, Ha Long Bay day cruise, Ninh Binh, Hoi An lanterns, Ba Na Hills Golden Bridge & Mekong Delta.",
    priceInr: 54999,
    image: vietnamHeroPic,
    badge: "Vietnam Special",
    detailsUrl: "/vietnam-itinerary",
    rating: 4.9,
    reviewsCount: 460,
    inclusions: [
      "4★ Hotel Stays in 3 Cities",
      "Ha Long Bay Cruise & Lunch",
      "Ba Na Hills Golden Bridge Pass",
      "Cu Chi Tunnels & Mekong Cruise"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Hanoi & Train Street", desc: "Private airport pickup, Hanoi Old Quarter walk, Hoan Kiem Lake, and Train Street viewing." },
      { day: 2, title: "Ha Long Bay Cruise Excursion & Kayaking", desc: "Luxury shuttle bus to Ha Long Bay. Sail past limestone karsts, Sung Sot cave & seafood lunch." },
      { day: 3, title: "Ninh Binh – Hoa Lu & Trang An Boat Tour", desc: "Ancient capital Hoa Lu, Trang An UNESCO sampan boat ride, and optional Mua Cave climb." },
      { day: 4, title: "Flight to Da Nang & Coastal Relaxation", desc: "Fly to Da Nang, check-in beachside hotel, My Khe Beach relaxation." },
      { day: 5, title: "Coconut Forest, Marble Mountains & Hoi An", desc: "Bamboo basket boat ride, Marble Mountains caves, and Hoi An Ancient Town lantern night." },
      { day: 6, title: "Ba Na Hills & Golden Bridge", desc: "World record cable car ride, Golden Bridge held by giant hands, and French Village." },
      { day: 7, title: "Flight to Ho Chi Minh City (Saigon)", desc: "Internal flight to Saigon, private hotel transfer, Ben Thanh night market leisure." },
      { day: 8, title: "Cu Chi Tunnels & Mekong Delta Cruise", desc: "Historical Cu Chi underground tunnels and Mekong River fruit orchard boat cruise." },
      { day: 9, title: "Saigon City Leisure & Landmarks", desc: "French colonial landmarks, Central Post Office, Notre-Dame Cathedral, and shopping." },
      { day: 10, title: "Saigon Check-out & Flight Home", desc: "Breakfast, souvenir shopping, and private transfer to Tan Son Nhat airport." }
    ]
  },
  {
    id: "europe-paris-swiss-alps",
    title: "Paris & Swiss Alps Special",
    category: "International & Luxury",
    duration: "7 Days / 6 Nights",
    description: "03N Paris + 03N Switzerland with Eiffel Tower Summit lift, Seine cruise, Disneyland, high-speed TGV train, Swiss Travel Pass & Mount Titlis.",
    priceInr: 119999,
    image: europeHeroPic,
    badge: "Europe Special",
    detailsUrl: "/europe-itinerary",
    rating: 4.9,
    reviewsCount: 540,
    inclusions: [
      "03N Paris + 03N Swiss 4★ Hotels",
      "Eiffel Summit Lift & Seine Cruise",
      "Disneyland Paris Admission Ticket",
      "Mount Titlis & Swiss Travel Pass"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Paris – City of Lights", desc: "Private transfer to Paris 4★ hotel. Evening at leisure exploring Parisian cafés." },
      { day: 2, title: "Paris Hop-On Bus, Seine Cruise & Eiffel Summit", desc: "Hop-On Hop-Off city tour, 1-hr Seine River cruise, and lift access to Eiffel Tower summit." },
      { day: 3, title: "Full Day Disneyland Paris Adventure", desc: "Full magical day at Disneyland Park with included 1 Day / 1 Park pass." },
      { day: 4, title: "High-Speed TGV Train to Switzerland & Bern", desc: "High-speed train to Geneva/Basel, scenic rail to hotel in Bern/Zurich." },
      { day: 5, title: "Mount Titlis Cable Car & Lake Lucerne Cruise", desc: "Revolving TITLIS Rotair cable car to 3,020m, Cliff Walk, and Lake Lucerne steamer cruise." },
      { day: 6, title: "Lindt Chocolate Museum, Zurich & Rhine Falls", desc: "Lindt chocolate fountain museum, Zurich Old Town walk, and Rhine Falls waterfall." },
      { day: 7, title: "Departure from Switzerland", desc: "Hotel breakfast, private airport transfer to Zurich/Geneva airport for return flight." }
    ]
  },
  {
    id: "malaysia-budget-friendly",
    title: "Malaysia Budget Friendly",
    category: "International & Luxury",
    duration: "4 Days / 3 Nights",
    description: "Explore Kuala Lumpur City Sightseeing Tour, Petronas Twin Towers photo stop, Merdeka Square, and Awana SkyWay Cable Car to Genting Highlands.",
    priceInr: 18999,
    image: malaysiaHeroPic,
    badge: "Malaysia Special",
    detailsUrl: "/malaysia-itinerary",
    rating: 4.8,
    reviewsCount: 290,
    inclusions: [
      "03 Nights 3★ Hotel in Kuala Lumpur",
      "Daily Hotel Breakfast",
      "Half-Day KL City Sightseeing Tour",
      "Genting Highlands & Awana Cable Car"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Kuala Lumpur & Shared Coach Transfer", desc: "Arrive at KLIA, meet representative for shared coach (SIC) transfer to your 3-star hotel. Check in and leisure evening." },
      { day: 2, title: "Half-Day Kuala Lumpur City Sightseeing Tour", desc: "Petronas Twin Towers exterior photo stop, Merdeka Square, National Mosque, and King's Palace." },
      { day: 3, title: "Genting Highlands Excursion & Two-Way Awana SkyWay Cable Car", desc: "Full-day Genting Highlands excursion with two-way Awana SkyWay cable car tickets." },
      { day: 4, title: "Hotel Check-out & Departure Transfer", desc: "Breakfast, check out, and scheduled shared coach transfer to KLIA for return flight." }
    ]
  },
  {
    id: "thailand-tropical-escape",
    title: "Thailand Tropical Escape & Island Adventure",
    category: "International & Luxury",
    duration: "6 Days / 5 Nights",
    description: "Bangkok Golden Buddha, Pattaya Coral Island speedboat ride, Alcazar Cabaret Show, Phuket Phi Phi island cruise & Promthep Cape sunset.",
    priceInr: 39999,
    image: thailandHeroPic,
    badge: "Thailand Special",
    detailsUrl: "/thailand-itinerary",
    rating: 4.9,
    reviewsCount: 380,
    inclusions: [
      "4★ Bangkok & Island Hotels",
      "Coral Island Speedboat Tour & Lunch",
      "Alcazar Cabaret Show Pass",
      "Phi Phi Island Speedboat Cruise"
    ],
    itinerary: [
      { day: 1, title: "Arrival in Bangkok & Transfer to Pattaya", desc: "Airport pickup, transfer to Pattaya, hotel check-in. Evening Alcazar Cabaret Show." },
      { day: 2, title: "Coral Island Speedboat Excursion & Lunch", desc: "Speedboat to Coral Island (Koh Larn) for water sports & Indian buffet lunch." },
      { day: 3, title: "Pattaya to Bangkok Temple & City Tour", desc: "Drive to Bangkok, visit Golden Buddha & Marble Temple, Gems Gallery, and shopping." },
      { day: 4, title: "Flight to Phuket & Beach Relaxation", desc: "Fly to Phuket, check-in beach resort, Patong Beach nightlife & Bangla Road." },
      { day: 5, title: "Phi Phi Island Speedboat Cruise & Lunch", desc: "Full-day speedboat excursion to Maya Bay, Pileh Lagoon, Monkey Beach & Phi Phi Don." },
      { day: 6, title: "Hotel Check-out & Phuket Airport Departure", desc: "Breakfast, souvenir shopping, and airport transfer for return flight." }
    ]
  }
];

function PackagesCarousel({
  packages,
  formatPrice,
  setSelectedPackage,
  scrollToEnquiry,
  highlightedPackageId,
}: {
  packages: IndiaPackage[];
  formatPrice: (price: number) => string;
  setSelectedPackage: (pkg: IndiaPackage) => void;
  scrollToEnquiry: (title?: string) => void;
  highlightedPackageId?: string | null;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollState = useCallback(() => {
    const el = containerRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 10);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
    }
  }, []);

  useEffect(() => {
    checkScrollState();
    const el = containerRef.current;
    if (el) {
      el.addEventListener("scroll", checkScrollState, { passive: true });
      window.addEventListener("resize", checkScrollState);
      return () => {
        el.removeEventListener("scroll", checkScrollState);
        window.removeEventListener("resize", checkScrollState);
      };
    }
  }, [checkScrollState, packages]);

  const handleScrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -360, behavior: "smooth" });
    }
  };

  const handleScrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 360, behavior: "smooth" });
    }
  };

  const openPackageItinerary = (pkg: IndiaPackage) => {
    if (pkg.detailsUrl) {
      window.history.pushState({}, "", pkg.detailsUrl);
      window.dispatchEvent(new PopStateEvent("popstate"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setSelectedPackage(pkg);
    }
  };

  return (
    <div className="relative group/carousel px-4 sm:px-8 xl:px-4">
      {/* Left Manual Arrow Button */}
      {packages.length > 1 && (
        <button
          onClick={handleScrollLeft}
          type="button"
          aria-label="Scroll left"
          disabled={!canScrollLeft}
          className={`absolute left-0 sm:left-1 xl:-left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-900/90 border border-amber-500/40 text-amber-400 flex items-center justify-center shadow-2xl transition-all duration-300 cursor-pointer ${
            canScrollLeft
              ? "opacity-90 hover:opacity-100 hover:bg-amber-500 hover:text-slate-950 hover:scale-110 active:scale-95 shadow-amber-500/20"
              : "opacity-30 cursor-not-allowed border-slate-800 text-slate-600 bg-slate-900/50"
          }`}
        >
          <ChevronLeft className="w-6 h-6 stroke-[3]" />
        </button>
      )}

      {/* Right Manual Arrow Button */}
      {packages.length > 1 && (
        <button
          onClick={handleScrollRight}
          type="button"
          aria-label="Scroll right"
          disabled={!canScrollRight}
          className={`absolute right-0 sm:right-1 xl:-right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-900/90 border border-amber-500/40 text-amber-400 flex items-center justify-center shadow-2xl transition-all duration-300 cursor-pointer ${
            canScrollRight
              ? "opacity-90 hover:opacity-100 hover:bg-amber-500 hover:text-slate-950 hover:scale-110 active:scale-95 shadow-amber-500/20"
              : "opacity-30 cursor-not-allowed border-slate-800 text-slate-600 bg-slate-900/50"
          }`}
        >
          <ChevronRight className="w-6 h-6 stroke-[3]" />
        </button>
      )}

      {/* Manual Horizontal Sliding Container */}
      <div
        ref={containerRef}
        className={`flex gap-6 overflow-x-auto no-scrollbar py-4 px-2 select-none scroll-smooth snap-x snap-mandatory ${
          packages.length === 1 ? "justify-center" : "justify-start"
        }`}
      >
        {packages.map((pkg) => {
          const isHighlighted = highlightedPackageId === pkg.id;
          return (
            <div
              key={pkg.id}
              id={`package-card-${pkg.id}`}
              role="link"
              tabIndex={0}
              onClick={() => openPackageItinerary(pkg)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openPackageItinerary(pkg);
                }
              }}
              className={`w-[82vw] sm:w-[340px] max-w-[360px] min-w-[260px] shrink-0 bg-white rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col group shadow-xl snap-start transition-all duration-500 relative cursor-pointer ${
                isHighlighted
                  ? "border-2 border-amber-500 ring-4 ring-amber-400/80 ring-offset-2 scale-[1.03] shadow-2xl shadow-amber-500/40 z-20"
                  : "border border-slate-200/90 hover:border-amber-400 shadow-slate-200/60 hover-card-3d"
              }`}
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                <span className="absolute top-4 left-4 bg-amber-500 text-slate-950 font-black text-[11px] px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                  {pkg.badge}
                </span>

                {isHighlighted && (
                  <span className="absolute top-4 right-4 bg-amber-400 text-slate-950 font-black text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-lg animate-pulse border border-slate-950/20">
                    Selected Package
                  </span>
                )}

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-bold px-3 py-1 rounded-lg border border-slate-800 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {pkg.duration}
                  </span>
                  <span className="bg-slate-950/80 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-lg border border-slate-800 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {pkg.rating} ({pkg.reviewsCount})
                  </span>
                </div>
              </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-xs text-amber-600 font-extrabold uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5" /> {pkg.category}
                </div>
                <h3 className="text-xl font-black text-slate-900 group-hover:text-amber-600 transition-colors">
                  {pkg.title}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-2 font-medium">
                  {pkg.description}
                </p>

                <div className="pt-2 space-y-2">
                  {pkg.inclusions.slice(0, 4).map((inc, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 font-bold" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-slate-500 text-[10px] block uppercase font-extrabold tracking-wider">
                    Starting From
                  </span>
                  <span className="text-xl font-black text-amber-600">
                    {formatPrice(pkg.priceInr)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollToEnquiry(pkg.title);
                    }}
                    className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer border-none"
                  >
                    Book
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openPackageItinerary(pkg);
                    }}
                    className="bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-black px-4 py-2.5 rounded-xl transition-all flex items-center gap-1 cursor-pointer shadow-md shadow-amber-500/30 ring-1 ring-amber-400/60 group-hover:scale-105 border-none"
                  >
                    <span>Itinerary</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      </div>
    </div>
  );
}

/**
 * AnimatedCounter:
 * Smooth counting animation triggered via IntersectionObserver when entering the viewport.
 * Uses an easeOutExpo curve for realistic counting deceleration, matching modern counter animations.
 */
function AnimatedCounter({
  target,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 2000,
}: {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasStarted(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -20px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out expo curve for counting animation
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = eased * target;

      setCount(current);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [hasStarted, target, duration]);

  const formatted =
    decimals > 0
      ? count.toFixed(decimals)
      : Math.floor(count).toLocaleString("en-IN");

  return (
    <span ref={ref} className="inline-block tabular-nums font-black">
      {prefix}
      {hasStarted ? formatted : (decimals > 0 ? (0).toFixed(decimals) : "0")}
      {suffix}
    </span>
  );
}

function MainContent() {
  const { formatPrice } = useCurrency();
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [, startTransition] = useTransition();

  const [selectedPackage, setSelectedPackage] = useState<IndiaPackage | null>(null);
  const [enquiryPackageTitle, setEnquiryPackageTitle] = useState("");
  const enquiryFormRef = useRef<HTMLDivElement>(null);

  const [isAutoPopUpOpen, setIsAutoPopUpOpen] = useState(false);
  const [highlightedPackageId, setHighlightedPackageId] = useState<string | null>(null);

  const scrollToEnquiry = useCallback((pkgTitle?: string) => {
    if (pkgTitle) {
      setEnquiryPackageTitle(pkgTitle);
    }
    enquiryFormRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleNavigateToPackageCard = useCallback((pkgId: string, categoryTab?: string) => {
    if (categoryTab) {
      setActiveTab(categoryTab);
    } else {
      setActiveTab("all");
    }
    setSearchQuery("");

    setTimeout(() => {
      const cardEl = document.getElementById(`package-card-${pkgId}`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: "smooth", inline: "center", block: "center" });
      } else {
        const pkgsEl = document.getElementById("packages");
        if (pkgsEl) pkgsEl.scrollIntoView({ behavior: "smooth" });
      }

      setHighlightedPackageId(pkgId);
      setTimeout(() => {
        setHighlightedPackageId((current) => (current === pkgId ? null : current));
      }, 3500);
    }, 120);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const pkgParam = params.get("package");
      const enquiryParam = params.get("enquiry");
      const tabParam = params.get("tab");

      if (pkgParam) {
        const found = FEATURED_PACKAGES.find((p) => p.id === pkgParam);
        if (found) {
          let tab = "all";
          if (found.id.includes("kashmir") || found.id.includes("manali")) tab = "north";
          else if (found.id.includes("kerala")) tab = "kerala";
          else if (found.id.includes("rajasthan")) tab = "rajasthan";
          else if (found.id.includes("goa")) tab = "goa";
          handleNavigateToPackageCard(found.id, tab);
          return;
        }
      } else if (tabParam) {
        setActiveTab(tabParam);
        setTimeout(() => {
          document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
        }, 200);
        return;
      } else if (enquiryParam) {
        scrollToEnquiry(enquiryParam);
        return;
      }

      // Default scroll to top on fresh visit without query params
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });

      if (window.location.hash && !window.location.hash.includes("package-card-")) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }

      const timerId = setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }, 50);

      const timer1 = setTimeout(() => {
        const activeTag = document.activeElement?.tagName?.toLowerCase();
        if (activeTag === "input" || activeTag === "textarea") return;
        setIsAutoPopUpOpen(true);
      }, 45000);

      const timer2 = setTimeout(() => {
        const activeTag = document.activeElement?.tagName?.toLowerCase();
        if (activeTag === "input" || activeTag === "textarea") return;
        setIsAutoPopUpOpen(true);
      }, 120000);

      return () => {
        clearTimeout(timerId);
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [handleNavigateToPackageCard, scrollToEnquiry]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      if (isAutoPopUpOpen && window.innerWidth >= 768) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "unset";
      }
    }
  }, [isAutoPopUpOpen]);

  const closeAutoPopUp = () => {
    setIsAutoPopUpOpen(false);
  };

  const filteredPackages = useMemo(() => {
    return FEATURED_PACKAGES.filter((pkg) => {
      const isIntl =
        pkg.id.includes("dubai") ||
        pkg.id.includes("thailand") ||
        pkg.id.includes("swiss") ||
        pkg.id.includes("singapore") ||
        pkg.id.includes("bali") ||
        pkg.id.includes("vietnam") ||
        pkg.id.includes("europe") ||
        pkg.id.includes("japan") ||
        pkg.id.includes("malaysia") ||
        pkg.category.toLowerCase().includes("international") ||
        Boolean(pkg.detailsUrl);

      let matchesTab = true;
      if (activeTab === "all") {
        matchesTab = true;
      } else if (activeTab === "international") {
        matchesTab = isIntl;
      } else if (activeTab === "domestic") {
        matchesTab = !isIntl;
      } else if (activeTab === "singapore") {
        matchesTab = pkg.id.includes("singapore") || pkg.title.toLowerCase().includes("singapore");
      } else if (activeTab === "japan") {
        matchesTab = pkg.id.includes("japan") || pkg.title.toLowerCase().includes("japan");
      } else if (activeTab === "bali") {
        matchesTab = pkg.id.includes("bali") || pkg.title.toLowerCase().includes("bali");
      } else if (activeTab === "thailand") {
        matchesTab =
          pkg.id.includes("thailand") ||
          pkg.title.toLowerCase().includes("thailand") ||
          pkg.title.toLowerCase().includes("phuket") ||
          pkg.description.toLowerCase().includes("thailand");
      } else if (activeTab === "vietnam") {
        matchesTab = pkg.id.includes("vietnam") || pkg.title.toLowerCase().includes("vietnam");
      } else if (activeTab === "europe") {
        matchesTab =
          pkg.id.includes("europe") ||
          pkg.id.includes("swiss") ||
          pkg.id.includes("paris") ||
          pkg.title.toLowerCase().includes("europe") ||
          pkg.title.toLowerCase().includes("swiss") ||
          pkg.title.toLowerCase().includes("paris");
      } else if (activeTab === "malaysia") {
        matchesTab = pkg.id.includes("malaysia") || pkg.title.toLowerCase().includes("malaysia");
      } else if (activeTab === "kashmir") {
        matchesTab = pkg.id.includes("kashmir") || pkg.title.toLowerCase().includes("kashmir");
      } else if (activeTab === "kerala") {
        matchesTab = pkg.id.includes("kerala") || pkg.title.toLowerCase().includes("kerala");
      } else if (activeTab === "north") {
        matchesTab =
          pkg.id.includes("kashmir") ||
          pkg.id.includes("manali") ||
          pkg.title.toLowerCase().includes("kashmir") ||
          pkg.title.toLowerCase().includes("manali");
      } else if (activeTab === "rajasthan") {
        matchesTab = pkg.id.includes("rajasthan") || pkg.title.toLowerCase().includes("rajasthan");
      } else if (activeTab === "goa") {
        matchesTab = pkg.id.includes("goa") || pkg.title.toLowerCase().includes("goa");
      } else if (activeTab === "manali") {
        matchesTab = pkg.id.includes("manali") || pkg.title.toLowerCase().includes("manali");
      }

      let matchesSearch = true;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        matchesSearch =
          pkg.title.toLowerCase().includes(q) ||
          pkg.category.toLowerCase().includes(q) ||
          pkg.description.toLowerCase().includes(q);
      }

      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-white text-slate-900 font-sans antialiased selection:bg-amber-500 selection:text-slate-950 relative">
      {/* Top Navbar Sticky across full page */}
      <div className="sticky top-0 z-50 w-full pointer-events-auto">
        <Navbar
          onPlanTripClick={(title) => scrollToEnquiry(title || "Custom Tour Plan")}
          onSelectCategory={(cat) => {
            setActiveTab(cat);
            document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
          }}
          onSelectPackage={(pkgId) => {
            const found = FEATURED_PACKAGES.find((p) => p.id === pkgId);
            if (found) {
              setSelectedPackage(found);
            }
          }}
          onNavigateToPackageCard={handleNavigateToPackageCard}
        />
      </div>

      {/* DeepJourneys-Inspired Hero + Singapore Cruise / Japan / Europe Spotlight */}
      <DeepJourneysHero
        onSelectCategory={(tab) => {
          startTransition(() => setActiveTab(tab));
          setSearchQuery("");
        }}
        onPlanTripClick={(title) => scrollToEnquiry(title || "Custom Tour Plan")}
      />

      {/* Luxury Stats Section (Matching Midnight Slate & Golden Amber Palette) */}
      <section className="relative bg-gradient-to-b from-slate-950 via-[#070e1d] to-slate-950 text-white py-20 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-slate-800/80">
        {/* Subtle Ambient Background Image with Dark Slate & Amber Radiance */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            src={sfmHero}
            alt="SFM Travelers Family Background"
            className="w-full h-full object-cover object-center opacity-10 filter brightness-75 contrast-125 saturate-50"
          />
          {/* Matching Slate & Amber Gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(245,158,11,0.15)_0%,rgba(217,119,6,0.06)_50%,transparent_80%)]" />
          {/* Subtle noise/stardust pattern */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.7) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 space-y-12 sm:space-y-16">
          {/* Section Header */}
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <span
              className="font-script text-amber-400 text-2xl sm:text-3xl font-bold block drop-shadow-sm"
              style={{ fontFamily: '"Caveat", cursive' }}
            >
              Explore Without Limits
            </span>
            <h3
              className="font-display text-white text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight"
              style={{
                fontFamily: '"Fraunces", Georgia, serif',
                fontVariationSettings: '"SOFT" 100, "WONK" 1',
              }}
            >
              Your Trusted Partner for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
                Unforgettable Global Adventures
              </span>
            </h3>
          </div>

          {/* 4 Frosted Glass Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {/* Card 1: Happy Travelers */}
            <div className="p-8 sm:p-9 rounded-3xl bg-slate-900/60 sm:bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-amber-400/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_20px_40px_-15px_rgba(0,0,0,0.7)] hover:bg-white/[0.08] hover:-translate-y-2 hover:shadow-[0_0_50px_-10px_rgba(245,158,11,0.35)] transition-all duration-500 group flex flex-col justify-between">
              <div>
                <div
                  className="font-display text-5xl sm:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-amber-50 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                  style={{
                    fontFamily: '"Fraunces", Georgia, serif',
                    fontVariationSettings: '"SOFT" 100, "WONK" 1',
                  }}
                >
                  <AnimatedCounter target={5000} suffix="+" duration={2000} />
                </div>
                <b
                  className="block mt-4 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] font-outfit"
                  style={{ fontFamily: '"Outfit", system-ui, sans-serif' }}
                >
                  Happy Travelers
                </b>
                <small
                  className="block mt-1.5 text-slate-300 font-outfit text-xs sm:text-sm leading-relaxed font-normal"
                  style={{ fontFamily: '"Outfit", system-ui, sans-serif' }}
                >
                  in the SFM Travels global network
                </small>
              </div>
            </div>

            {/* Card 2: Verified Rating */}
            <div className="p-8 sm:p-9 rounded-3xl bg-slate-900/60 sm:bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-amber-400/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_20px_40px_-15px_rgba(0,0,0,0.7)] hover:bg-white/[0.08] hover:-translate-y-2 hover:shadow-[0_0_50px_-10px_rgba(245,158,11,0.35)] transition-all duration-500 group flex flex-col justify-between">
              <div>
                <div
                  className="font-display text-5xl sm:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-amber-50 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(245,158,11,0.3)] flex items-baseline gap-1"
                  style={{
                    fontFamily: '"Fraunces", Georgia, serif',
                    fontVariationSettings: '"SOFT" 100, "WONK" 1',
                  }}
                >
                  <AnimatedCounter target={4.9} decimals={1} duration={1800} />
                  <span className="text-3xl sm:text-4xl text-amber-400">★</span>
                </div>
                <b
                  className="block mt-4 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] font-outfit"
                  style={{ fontFamily: '"Outfit", system-ui, sans-serif' }}
                >
                  Verified Rating
                </b>
                <small
                  className="block mt-1.5 text-slate-300 font-outfit text-xs sm:text-sm leading-relaxed font-normal"
                  style={{ fontFamily: '"Outfit", system-ui, sans-serif' }}
                >
                  quality reviews across Google and TripAdvisor
                </small>
              </div>
            </div>

            {/* Card 3: Partner Hotels */}
            <div className="p-8 sm:p-9 rounded-3xl bg-slate-900/60 sm:bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-amber-400/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_20px_40px_-15px_rgba(0,0,0,0.7)] hover:bg-white/[0.08] hover:-translate-y-2 hover:shadow-[0_0_50px_-10px_rgba(245,158,11,0.35)] transition-all duration-500 group flex flex-col justify-between">
              <div>
                <div
                  className="font-display text-5xl sm:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-amber-50 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                  style={{
                    fontFamily: '"Fraunces", Georgia, serif',
                    fontVariationSettings: '"SOFT" 100, "WONK" 1',
                  }}
                >
                  <AnimatedCounter target={200} suffix="+" duration={1800} />
                </div>
                <b
                  className="block mt-4 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] font-outfit"
                  style={{ fontFamily: '"Outfit", system-ui, sans-serif' }}
                >
                  Partner Hotels
                </b>
                <small
                  className="block mt-1.5 text-slate-300 font-outfit text-xs sm:text-sm leading-relaxed font-normal"
                  style={{ fontFamily: '"Outfit", system-ui, sans-serif' }}
                >
                  handpicked 4★ and 5★ luxury stays
                </small>
              </div>
            </div>

            {/* Card 4: 24/7 Concierge */}
            <div className="p-8 sm:p-9 rounded-3xl bg-slate-900/60 sm:bg-white/[0.04] backdrop-blur-xl border border-white/10 hover:border-amber-400/50 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15),0_20px_40px_-15px_rgba(0,0,0,0.7)] hover:bg-white/[0.08] hover:-translate-y-2 hover:shadow-[0_0_50px_-10px_rgba(245,158,11,0.35)] transition-all duration-500 group flex flex-col justify-between">
              <div>
                <div
                  className="font-display text-5xl sm:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-amber-50 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(245,158,11,0.3)]"
                  style={{
                    fontFamily: '"Fraunces", Georgia, serif',
                    fontVariationSettings: '"SOFT" 100, "WONK" 1',
                  }}
                >
                  <AnimatedCounter target={24} suffix="/7" duration={1500} />
                </div>
                <b
                  className="block mt-4 text-amber-400 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] font-outfit"
                  style={{ fontFamily: '"Outfit", system-ui, sans-serif' }}
                >
                  Concierge Care
                </b>
                <small
                  className="block mt-1.5 text-slate-300 font-outfit text-xs sm:text-sm leading-relaxed font-normal"
                  style={{ fontFamily: '"Outfit", system-ui, sans-serif' }}
                >
                  dedicated on-ground personal trip support
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-24 px-4 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-700 text-xs font-extrabold uppercase tracking-widest shadow-sm">
            <Award className="w-3.5 h-3.5" /> Tailormade Packages
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Dream Destinations, One Journey Away.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-medium">
            ALL-INCLUSIVE ITINERARIES WITH LUXURY STAYS, PRIVATE AIR-CONDITIONED VEHICLES, DRIVER-CUM-GUIDES, AND 24/7 ON-GROUND ASSISTANCE.
          </p>
        </div>

        <SearchBox
          activeTab={activeTab}
          onTabChange={(tab) => {
            startTransition(() => setActiveTab(tab));
            setSearchQuery("");
          }}
          onSearchChange={(q) => setSearchQuery(q)}
          onGetQuote={() => scrollToEnquiry("Customized Destination Plan")}
        />

        {filteredPackages.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 p-12 rounded-3xl text-center space-y-4 max-w-md mx-auto shadow-sm">
            <p className="text-slate-700 text-base font-bold">No packages found matching your query.</p>
            <button
              onClick={() => {
                setActiveTab("all");
                setSearchQuery("");
              }}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <PackagesCarousel
            packages={filteredPackages}
            formatPrice={formatPrice}
            setSelectedPackage={setSelectedPackage}
            scrollToEnquiry={scrollToEnquiry}
            highlightedPackageId={highlightedPackageId}
          />
        )}
      </section>

      {/* Customer Testimonials / Reviews */}
      <TestimonialsSection />

      {/* Journey In Frames (Pure CSS Realistic Reflection Gallery - Slides with Cursor) */}
      <JourneyInFramesSection />

      {/* FAQs Section */}
      <FaqSection />

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* Enquiry Form Section - Crisp HD Container */}
      <section ref={enquiryFormRef} id="enquiry" className="py-24 px-4 bg-gradient-to-b from-slate-50 via-amber-50/20 to-slate-100 border-t border-slate-200/60 relative">
        <div className="max-w-4xl mx-auto bg-white border border-slate-200/90 p-8 sm:p-12 rounded-3xl shadow-2xl shadow-slate-300/40 space-y-8 relative z-10">
          <div className="text-center space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Free Instant Quote
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Plan Your Customized India Trip
            </h2>
            <p className="text-slate-600 text-sm max-w-xl mx-auto leading-relaxed font-medium">
              Fill in your trip details below and our senior India destination manager will prepare a customized day-wise itinerary & best pricing quote within 30 minutes.
            </p>
          </div>

          <InlineEnquiryForm initialPackageTitle={enquiryPackageTitle} source="india_portal_inline" />
        </div>
      </section>

      {/* Detailed Itinerary Modal */}
      <ItineraryModal
        packageData={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onBook={(pkg) => {
          setSelectedPackage(null);
          scrollToEnquiry(pkg.title);
        }}
        formatPrice={formatPrice}
      />

      {/* Visit Our Office - Google Maps & Contact (Birla Open Minds Inspired) */}
      <VisitOfficeSection />

      {/* Footer */}
      <FooterSection />

      {/* Floating Circular Revolving Social Menu */}
      <CircularSocialMenu />

      {/* Auto Pop-Up Enquiry Form Modal */}
      {isAutoPopUpOpen && (
        <div
          onClick={closeAutoPopUp}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-500/30 max-h-[90vh] overflow-y-auto cursor-default"
          >
            <button
              onClick={closeAutoPopUp}
              aria-label="Close form"
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-950 bg-slate-100 hover:bg-amber-100 p-2.5 rounded-full transition-all cursor-pointer z-10 shadow-sm"
            >
              <X className="w-5 h-5 font-bold" />
            </button>

            <div className="text-center space-y-2 mb-6">
              <div className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-800 border border-amber-500/20 text-[11px] font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-amber-600 animate-pulse" /> Free Custom Trip Quote
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Plan Your Dream India Trip
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm font-medium leading-relaxed">
                Fill in your travel details to get a customized day-wise itinerary & best pricing quote within 30 minutes!
              </p>
            </div>

            <InlineEnquiryForm initialPackageTitle="Customized India Vacation" source="india_portal_popup" />
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const onPopState = () => {
      setPathname(window.location.pathname);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [pathname]);

  const isAdmin =
    pathname.includes("/admin") ||
    pathname.includes("/enquiries") ||
    pathname.includes("/sheets");

  const renderContent = () => {
    if (pathname.includes("/singapore-cruise-itinerary") || pathname.includes("/singapore-cruise")) {
      return <SingaporeCruiseItineraryPage />;
    }
    if (pathname.includes("/singapore-itinerary") || pathname.includes("/singapore")) {
      return <SingaporeItineraryPage />;
    }
    if (pathname.includes("/vietnam-itinerary") || pathname.includes("/vietnam")) {
      return <VietnamItineraryPage />;
    }
    if (pathname.includes("/thailand-itinerary") || pathname.includes("/thailand")) {
      return <ThailandItineraryPage />;
    }
    if (pathname.includes("/europe-itinerary") || pathname.includes("/europe")) {
      return <EuropeItineraryPage />;
    }
    if (pathname.includes("/japan-itinerary") || pathname.includes("/japan")) {
      return <JapanItineraryPage />;
    }
    if (pathname.includes("/bali-itinerary") || pathname.includes("/bali")) {
      return <BaliItineraryPage />;
    }
    if (pathname.includes("/malaysia-itinerary") || pathname.includes("/malaysia")) {
      return <MalaysiaItineraryPage />;
    }
    if (pathname.includes("/about")) {
      return <AboutPage />;
    }
    if (pathname.includes("/register") || pathname.includes("/signup")) {
      return <RegisterPage />;
    }
    if (pathname.includes("/login") || pathname.includes("/signin")) {
      return <LoginPage />;
    }
    if (
      pathname.includes("/user-panel") ||
      pathname.includes("/dashboard") ||
      pathname.includes("/account") ||
      pathname.includes("/my-trips")
    ) {
      return <UserPanelPage />;
    }
    if (pathname.includes("/thank-you") || pathname === "/thankyou" || pathname === "/thanks") {
      return <ThankYouPage />;
    }
    if (pathname.includes("/contact-us") || pathname === "/contact") {
      return <ContactUsPage />;
    }
    if (pathname.includes("/privacy-policy") || pathname.includes("/privacy")) {
      return <PrivacyPolicyPage />;
    }
    if (isAdmin) {
      return <AdminEnquiriesPage />;
    }
    return <MainContent />;
  };

  const isAuthOrPanel =
    pathname.includes("/register") ||
    pathname.includes("/login") ||
    pathname.includes("/user-panel") ||
    pathname.includes("/dashboard");

  return (
    <AuthProvider>
      <CurrencyProvider>
        {renderContent()}
        <AuthModal />
        {!isAdmin && !isAuthOrPanel && <FloatingEventsWidget />}
      </CurrencyProvider>
    </AuthProvider>
  );
}
