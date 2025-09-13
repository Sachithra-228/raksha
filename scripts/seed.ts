import mongoose from "mongoose";
import connectDB from "../src/lib/mongodb";
import {
  User,
  Provider,
  Vehicle,
  Activity,
  Photographer,
  TourPackage,
  Booking,
  Review,
  Payment,
  PromoCode,
  Availability,
} from "../src/models";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("MONGODB_URI environment variable is required");
  process.exit(1);
}

async function seedDatabase() {
  try {
    console.log("🌱 Starting database seed...");
    
    // Connect to MongoDB
    await connectDB();
    console.log("✅ Connected to MongoDB");

    // Clear existing data
    console.log("🧹 Clearing existing data...");
    await Promise.all([
      User.deleteMany({}),
      Provider.deleteMany({}),
      Vehicle.deleteMany({}),
      Activity.deleteMany({}),
      Photographer.deleteMany({}),
      TourPackage.deleteMany({}),
      Booking.deleteMany({}),
      Review.deleteMany({}),
      Payment.deleteMany({}),
      PromoCode.deleteMany({}),
      Availability.deleteMany({}),
    ]);
    console.log("✅ Cleared existing data");

    // Create users
    console.log("👥 Creating users...");
    const users = await User.create([
      {
        name: "Admin User",
        email: "admin@raksha.lk",
        role: "superadmin",
        phone: "+94 11 234 5678",
        locale: "en",
      },
      {
        name: "John Doe",
        email: "john@example.com",
        role: "customer",
        phone: "+94 77 123 4567",
        locale: "en",
      },
      {
        name: "Sarah Wilson",
        email: "sarah@example.com",
        role: "customer",
        phone: "+94 77 234 5678",
        locale: "en",
      },
      {
        name: "Premier Car Rentals",
        email: "premier@example.com",
        role: "provider",
        phone: "+94 11 345 6789",
        locale: "en",
      },
      {
        name: "Adventure Lanka",
        email: "adventure@example.com",
        role: "provider",
        phone: "+94 11 456 7890",
        locale: "en",
      },
      {
        name: "Photo Pro Sri Lanka",
        email: "photo@example.com",
        role: "provider",
        phone: "+94 11 567 8901",
        locale: "en",
      },
    ]);
    console.log(`✅ Created ${users.length} users`);

    // Create providers
    console.log("🏢 Creating providers...");
    const providers = await Provider.create([
      {
        userId: users[3]._id,
        type: "driver",
        payoutAccount: {
          bankName: "Commercial Bank",
          accountNumber: "1234567890",
          accountHolderName: "Premier Car Rentals",
        },
        ratingAvg: 4.8,
        ratingCount: 150,
        isApproved: true,
      },
      {
        userId: users[4]._id,
        type: "activity",
        payoutAccount: {
          bankName: "Sampath Bank",
          accountNumber: "2345678901",
          accountHolderName: "Adventure Lanka",
        },
        ratingAvg: 4.7,
        ratingCount: 89,
        isApproved: true,
      },
      {
        userId: users[5]._id,
        type: "photographer",
        payoutAccount: {
          bankName: "People's Bank",
          accountNumber: "3456789012",
          accountHolderName: "Photo Pro Sri Lanka",
        },
        ratingAvg: 4.9,
        ratingCount: 67,
        isApproved: true,
      },
    ]);
    console.log(`✅ Created ${providers.length} providers`);

    // Create vehicles
    console.log("🚗 Creating vehicles...");
    const vehicles = await Vehicle.create([
      {
        providerId: providers[0]._id,
        category: "Super Luxury SUVs",
        make: "Toyota",
        vehicleModel: "Land Cruiser",
        year: 2023,
        seats: 7,
        luggage: 4,
        transmission: "Automatic",
        images: ["/placeholder-vehicle.svg"],
        basePricePerDay: 45000,
        pricePerKm: 150,
        pricePerHour: 2500,
        includedKm: 200,
        excessKmRate: 200,
        features: ["AC", "WiFi", "Water", "Driver", "Child Seat", "GPS Navigation"],
        isAvailable: true,
      },
      {
        providerId: providers[0]._id,
        category: "Luxury SUVs",
        make: "Mercedes",
        vehicleModel: "E-Class",
        year: 2023,
        seats: 5,
        luggage: 3,
        transmission: "Automatic",
        images: ["/placeholder-vehicle.svg"],
        basePricePerDay: 35000,
        pricePerKm: 120,
        pricePerHour: 2000,
        includedKm: 200,
        excessKmRate: 180,
        features: ["AC", "WiFi", "Water", "Driver"],
        isAvailable: true,
      },
      {
        providerId: providers[0]._id,
        category: "Sedan Cars",
        make: "Toyota",
        vehicleModel: "Camry",
        year: 2023,
        seats: 5,
        luggage: 2,
        transmission: "Automatic",
        images: ["/placeholder-vehicle.svg"],
        basePricePerDay: 25000,
        pricePerKm: 100,
        pricePerHour: 1500,
        includedKm: 200,
        excessKmRate: 150,
        features: ["AC", "Water", "Driver"],
        isAvailable: true,
      },
      {
        providerId: providers[0]._id,
        category: "Mini Coaches",
        make: "Toyota",
        vehicleModel: "Hiace",
        year: 2023,
        seats: 12,
        luggage: 6,
        transmission: "Manual",
        images: ["/placeholder-vehicle.svg"],
        basePricePerDay: 30000,
        pricePerKm: 120,
        pricePerHour: 1800,
        includedKm: 200,
        excessKmRate: 160,
        features: ["AC", "Water", "Driver", "Microphone"],
        isAvailable: true,
      },
    ]);
    console.log(`✅ Created ${vehicles.length} vehicles`);

    // Create activities
    console.log("🏔️ Creating activities...");
    const activities = await Activity.create([
      {
        providerId: providers[1]._id,
        title: "Ella Rock Hiking Adventure",
        category: "Hiking",
        difficulty: "Moderate",
        durationHours: 6,
        maxGroup: 12,
        basePrice: 8000,
        addOns: [
          { name: "Lunch Pack", price: 2000 },
          { name: "Professional Guide", price: 3000 },
        ],
        inclusions: ["Guide", "Water", "Snacks", "Transport", "Safety Equipment"],
        exclusions: ["Lunch", "Personal items", "Gratuities"],
        safetyNotes: ["Wear comfortable hiking shoes", "Bring sunscreen", "Stay hydrated"],
        images: ["/placeholder-activity.svg"],
        isAvailable: true,
      },
      {
        providerId: providers[1]._id,
        title: "White Water Rafting - Kelani River",
        category: "Water Sports",
        difficulty: "Hard",
        durationHours: 4,
        maxGroup: 8,
        basePrice: 12000,
        addOns: [
          { name: "Photography", price: 5000 },
          { name: "Lunch", price: 2500 },
        ],
        inclusions: ["Equipment", "Guide", "Safety gear", "Transport", "Insurance"],
        exclusions: ["Lunch", "Personal items", "Gratuities"],
        safetyNotes: ["Swimming ability required", "Follow guide instructions", "No alcohol before activity"],
        images: ["/placeholder-activity.svg"],
        isAvailable: true,
      },
      {
        providerId: providers[1]._id,
        title: "Safari in Yala National Park",
        category: "Wildlife",
        difficulty: "Easy",
        durationHours: 8,
        maxGroup: 6,
        basePrice: 15000,
        addOns: [
          { name: "Professional Photographer", price: 8000 },
          { name: "Lunch", price: 3000 },
        ],
        inclusions: ["Jeep", "Guide", "Park fees", "Binoculars", "Water"],
        exclusions: ["Lunch", "Personal items", "Gratuities"],
        safetyNotes: ["Stay in vehicle", "No feeding animals", "Follow guide instructions"],
        images: ["/placeholder-activity.svg"],
        isAvailable: true,
      },
    ]);
    console.log(`✅ Created ${activities.length} activities`);

    // Create photographers
    console.log("📸 Creating photographers...");
    const photographers = await Photographer.create([
      {
        providerId: providers[2]._id,
        genres: ["Wedding", "Portrait", "Travel", "Event"],
        hourlyRate: 15000,
        dayRate: 80000,
        portfolio: ["/placeholder-photographer.svg"],
        serviceRadiusKm: 50,
        languages: ["English", "Sinhala", "Tamil"],
        equipment: ["Canon EOS R5", "Professional lighting", "Drone", "Multiple lenses"],
        bio: "Professional photographer with 10+ years experience specializing in weddings and travel photography across Sri Lanka.",
        isAvailable: true,
      },
      {
        providerId: providers[2]._id,
        genres: ["Fashion", "Commercial", "Portrait"],
        hourlyRate: 20000,
        dayRate: 100000,
        portfolio: ["/placeholder-photographer.svg"],
        serviceRadiusKm: 30,
        languages: ["English", "Sinhala"],
        equipment: ["Sony A7R IV", "Studio lighting", "Backdrop sets"],
        bio: "Fashion and commercial photographer with studio and outdoor shooting capabilities.",
        isAvailable: true,
      },
    ]);
    console.log(`✅ Created ${photographers.length} photographers`);

    // Create tour packages
    console.log("🗺️ Creating tour packages...");
    const tourPackages = await TourPackage.create([
      {
        title: "Classic Sri Lanka - 7 Days",
        nights: 7,
        cities: ["Colombo", "Kandy", "Nuwara Eliya", "Ella", "Mirissa", "Galle"],
        hotelTier: "premium",
        basePricePerPerson: 125000,
        inclusions: [
          "7 nights accommodation",
          "Private vehicle with driver",
          "Professional guide",
          "All meals",
          "Entrance fees",
          "Airport transfers",
        ],
        exclusions: ["International flights", "Personal expenses", "Gratuities", "Travel insurance"],
        images: ["/placeholder-tour.svg"],
        description: "Experience the best of Sri Lanka in this comprehensive 7-day tour covering cultural sites, tea plantations, beaches, and wildlife.",
        itinerary: [
          {
            day: 1,
            city: "Colombo",
            activities: ["City tour", "Shopping", "Cultural sites"],
            accommodation: "Colombo Hotel",
          },
          {
            day: 2,
            city: "Kandy",
            activities: ["Temple of the Tooth", "Cultural show", "Botanical gardens"],
            accommodation: "Kandy Hotel",
          },
          {
            day: 3,
            city: "Nuwara Eliya",
            activities: ["Tea plantation tour", "Horton Plains", "Train ride"],
            accommodation: "Nuwara Eliya Hotel",
          },
          {
            day: 4,
            city: "Ella",
            activities: ["Ella Rock hike", "Nine Arch Bridge", "Little Adam's Peak"],
            accommodation: "Ella Hotel",
          },
          {
            day: 5,
            city: "Mirissa",
            activities: ["Whale watching", "Beach time", "Sunset viewing"],
            accommodation: "Mirissa Hotel",
          },
          {
            day: 6,
            city: "Galle",
            activities: ["Galle Fort", "Beach time", "Shopping"],
            accommodation: "Galle Hotel",
          },
          {
            day: 7,
            city: "Colombo",
            activities: ["Return to Colombo", "Airport transfer"],
          },
        ],
        isAvailable: true,
      },
      {
        title: "Adventure Sri Lanka - 5 Days",
        nights: 5,
        cities: ["Colombo", "Kandy", "Ella", "Mirissa"],
        hotelTier: "comfort",
        basePricePerPerson: 85000,
        inclusions: [
          "5 nights accommodation",
          "Private vehicle",
          "Adventure activities",
          "Meals",
          "Equipment rental",
        ],
        exclusions: ["International flights", "Personal expenses", "Gratuities"],
        images: ["/placeholder-tour.svg"],
        description: "Perfect for adventure seekers! This 5-day tour includes hiking, rafting, and beach activities.",
        itinerary: [
          {
            day: 1,
            city: "Colombo",
            activities: ["Arrival", "City orientation"],
            accommodation: "Colombo Hotel",
          },
          {
            day: 2,
            city: "Kandy",
            activities: ["Temple visit", "Cultural show"],
            accommodation: "Kandy Hotel",
          },
          {
            day: 3,
            city: "Ella",
            activities: ["Ella Rock hike", "Nine Arch Bridge"],
            accommodation: "Ella Hotel",
          },
          {
            day: 4,
            city: "Mirissa",
            activities: ["Whale watching", "Beach activities"],
            accommodation: "Mirissa Hotel",
          },
          {
            day: 5,
            city: "Colombo",
            activities: ["Return to Colombo", "Departure"],
          },
        ],
        isAvailable: true,
      },
    ]);
    console.log(`✅ Created ${tourPackages.length} tour packages`);

    // Create reviews
    console.log("⭐ Creating reviews...");
    const reviews = await Review.create([
      {
        userId: users[1]._id,
        serviceType: "vehicle",
        serviceId: vehicles[0]._id,
        bookingId: new mongoose.Types.ObjectId(),
        rating: 5,
        text: "Excellent service! The driver was professional and the vehicle was in perfect condition. Highly recommended!",
        images: [],
        isVerified: true,
        isModerated: true,
      },
      {
        userId: users[2]._id,
        serviceType: "activity",
        serviceId: activities[0]._id,
        bookingId: new mongoose.Types.ObjectId(),
        rating: 4,
        text: "Great hiking experience! The guide was knowledgeable and the views were amazing.",
        images: [],
        isVerified: true,
        isModerated: true,
      },
      {
        userId: users[1]._id,
        serviceType: "photography",
        serviceId: photographers[0]._id,
        bookingId: new mongoose.Types.ObjectId(),
        rating: 5,
        text: "Outstanding photography service! The photographer was creative and professional.",
        images: [],
        isVerified: true,
        isModerated: true,
      },
    ]);
    console.log(`✅ Created ${reviews.length} reviews`);

    // Create promo codes
    console.log("🎫 Creating promo codes...");
    const promoCodes = await PromoCode.create([
      {
        code: "WELCOME20",
        discountType: "percent",
        value: 20,
        validFrom: new Date(),
        validTo: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        maxUses: 100,
        used: 0,
        minSpend: 50000,
        serviceTypes: ["vehicle", "activity", "photography", "tour"],
        isActive: true,
      },
      {
        code: "SAVE5000",
        discountType: "amount",
        value: 5000,
        validFrom: new Date(),
        validTo: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days
        maxUses: 50,
        used: 0,
        minSpend: 25000,
        serviceTypes: ["vehicle"],
        isActive: true,
      },
    ]);
    console.log(`✅ Created ${promoCodes.length} promo codes`);

    // Create availability
    console.log("📅 Creating availability...");
    const today = new Date();
    const availabilityData = [];
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(today.getTime() + i * 24 * 60 * 60 * 1000);
      
      // Vehicle availability
      for (const vehicle of vehicles) {
        availabilityData.push({
          ownerType: "vehicle",
          ownerId: vehicle._id,
          date,
          slots: [
            {
              start: new Date(date.getTime() + 8 * 60 * 60 * 1000), // 8 AM
              end: new Date(date.getTime() + 20 * 60 * 60 * 1000), // 8 PM
              quantity: 1,
            },
          ],
          isAvailable: true,
        });
      }
      
      // Activity availability
      for (const activity of activities) {
        availabilityData.push({
          ownerType: "activity",
          ownerId: activity._id,
          date,
          slots: [
            {
              start: new Date(date.getTime() + 6 * 60 * 60 * 1000), // 6 AM
              end: new Date(date.getTime() + 18 * 60 * 60 * 1000), // 6 PM
              quantity: activity.maxGroup,
            },
          ],
          isAvailable: true,
        });
      }
    }
    
    await Availability.insertMany(availabilityData);
    console.log(`✅ Created ${availabilityData.length} availability records`);

    console.log("🎉 Database seeding completed successfully!");
    console.log("\n📊 Summary:");
    console.log(`- Users: ${users.length}`);
    console.log(`- Providers: ${providers.length}`);
    console.log(`- Vehicles: ${vehicles.length}`);
    console.log(`- Activities: ${activities.length}`);
    console.log(`- Photographers: ${photographers.length}`);
    console.log(`- Tour Packages: ${tourPackages.length}`);
    console.log(`- Reviews: ${reviews.length}`);
    console.log(`- Promo Codes: ${promoCodes.length}`);
    console.log(`- Availability Records: ${availabilityData.length}`);
    
    console.log("\n🔑 Demo Credentials:");
    console.log("Admin: admin@raksha.lk");
    console.log("Customer: john@example.com");
    console.log("Provider: premier@example.com");

  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Database connection closed");
  }
}

// Run the seed function
seedDatabase();
