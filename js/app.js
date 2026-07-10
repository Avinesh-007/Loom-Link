/**
 * LoomLink – Digital Product Passport for Authentic Indian Handloom
 * Master Client-Side Application Script
 * 
 * Provides:
 * 1. Rich structured seed data of 8 traditional handloom products & weavers.
 * 2. Local storage persistence layer (mocks database operations).
 * 3. Dynamic page routing and data binding for all HTML pages.
 * 4. Scanner simulation, product registration, dynamic rendering.
 */

// --- SEED DATABASE ---
const SEED_PRODUCTS = [
  {
    id: "prod-001",
    name: "Varanasi Kadwa Katan Silk Saree",
    weaveType: "Banarasi Kadwa",
    material: "100% Pure Mulberry Silk & Gold Zari",
    region: "Varanasi, Uttar Pradesh",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    tagline: "Woven gold from the sacred ghats of Kashi.",
    productionDate: "2026-05-15",
    giTag: "GI-Registered No. 59",
    sustainabilityScore: 98,
    careInstructions: "Dry clean only. Store wrapped in soft muslin cloth to protect zari from oxidization.",
    story: "Woven by the legendary Devendra Kumar, this Banarasi masterpiece represents the pinnacle of royal heritage. The 'Kadwa' technique requires weaving each floral motif individually by hand using fine gold-wrapped silver thread (zari), with no loose threads at the back. It represents 28 days of uninterrupted labor and generations of family heritage.",
    weaver: {
      id: "weav-001",
      name: "Devendra Kumar",
      age: 48,
      village: "Sarai Mohana",
      state: "Uttar Pradesh",
      experience: 25,
      rating: 4.9,
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&h=400&q=80",
      bio: "Devendra is a fifth-generation weaver whose ancestors designed garments for the court of Awadh. He maintains three looms in his home and has trained over 40 local youth, keeping the exquisite Kadwa technique alive in the face of modern powerlooms."
    },
    blockchainHash: "0x8f2a4c11e03948db872bca5e3962b8cf14546c19bb9f33ae45b12da673752e0c",
    certifications: {
      giTagNumber: "GI-59-TX-8492",
      handloomMark: "HLM-2026-90422",
      silkMark: "SMO-7482-A"
    },
    sustainability: {
      carbonFootprint: "0.4 kg CO2e (94% lower than powerlooms)",
      dyesUsed: "Natural vegetable extracts and safe azo-free direct dyes",
      artisanEarning: "₹18,500 direct cooperative payout (fair trade certified)"
    },
    specifications: {
      warpWeft: "2-Ply Mulberry Silk Warp, 3-Ply Katan Weft",
      timeTaken: "28 Days on Pit Loom",
      technique: "Hand-guided jacquard with wooden bobbins"
    }
  },
  {
    id: "prod-002",
    name: "Pochampally Double Ikat Cotton Saree",
    weaveType: "Pochampally Ikat",
    material: "Organic Combed Khadi Cotton",
    region: "Pochampally, Telangana",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    tagline: "Symmetric geometry dyed in nature's hues.",
    productionDate: "2026-06-02",
    giTag: "GI-Registered No. 4",
    sustainabilityScore: 95,
    careInstructions: "Hand wash separately in cold water with mild detergent. Dry in shade.",
    story: "This saree utilizes the rare Double Ikat technique where both warp and weft threads are individually tie-dyed with absolute mathematical precision before weaving. K. Lakshmi aligns these threads perfectly on her handloom to create beautiful geometric patterns with characteristic feathered edges.",
    weaver: {
      id: "weav-002",
      name: "K. Lakshmi",
      age: 39,
      village: "Kanumukla",
      state: "Telangana",
      experience: 18,
      rating: 4.8,
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80",
      bio: "Lakshmi started tie-dyeing at age 12, working alongside her mother. Today, she leads a local self-help group of 15 women weavers, ensuring secure livelihoods and credit access for women artisan weavers across her village."
    },
    blockchainHash: "0x4c99e1201d4b8eef927ba395ba58ee241b17aef92cdbe3c7a0d4c81fa79e12bf",
    certifications: {
      giTagNumber: "GI-04-TX-3921",
      handloomMark: "HLM-2026-82194",
      silkMark: "N/A (100% Pure Organic Cotton)"
    },
    sustainability: {
      carbonFootprint: "0.15 kg CO2e (Zero electricity water-harvested loom)",
      dyesUsed: "Indigo, Madder Root, and Pomegranate rind natural dyes",
      artisanEarning: "₹14,200 direct bank transfer under cooperative guidelines"
    },
    specifications: {
      warpWeft: "80s Count Pure Handspun Cotton",
      timeTaken: "14 Days",
      technique: "Tie-and-Dye double alignment frame"
    }
  },
  {
    id: "prod-003",
    name: "Kanchipuram Korvai Royal Silk Saree",
    weaveType: "Kanjeevaram Korvai",
    material: "Heavy Mulberry Silk & Pure Gold-Silver Zari",
    region: "Kanchipuram, Tamil Nadu",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    tagline: "Temple borders bound by ancestral knots.",
    productionDate: "2026-04-10",
    giTag: "GI-Registered No. 12",
    sustainabilityScore: 97,
    careInstructions: "Professional dry clean only. Wrap in soft cotton fabric; do not hang on metal hangers.",
    story: "In this Kanchipuram Korvai saree, the bright pallu and borders are woven separately from the main body, and then interlocked with a beautiful 'temple' serration. Three shuttles are operated simultaneously by R. Srinivasan and his weaving partner to bind the contrasting silks with absolute, everlasting strength.",
    weaver: {
      id: "weav-003",
      name: "R. Srinivasan",
      age: 52,
      village: "Pillaiyarpalayam",
      state: "Tamil Nadu",
      experience: 30,
      rating: 4.95,
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80",
      bio: "Srinivasan is a national award winner. He operates a cooperative workshop that preserves the ancient three-shuttle loom systems and specializes in recreating 18th-century temple architectural motifs on silk fabrics."
    },
    blockchainHash: "0xe21f4bc82d001b6c7a9dfbe930ab78f24b17aef92cdbe3c7a0d4c81fa79e12be8",
    certifications: {
      giTagNumber: "GI-12-TX-4512",
      handloomMark: "HLM-2026-21849",
      silkMark: "SMO-1029-K"
    },
    sustainability: {
      carbonFootprint: "0.5 kg CO2e",
      dyesUsed: "Eco-friendly natural direct dyes, heavy metal-free",
      artisanEarning: "₹21,000 direct payout from Kanchipuram Cooperative Union"
    },
    specifications: {
      warpWeft: "3-Ply Silk Warp, 4-Ply Twisted Silk Weft (heavy body)",
      timeTaken: "24 Days",
      technique: "Three-shuttle interlocking Korvai system"
    }
  },
  {
    id: "prod-004",
    name: "Patan Royal Double Ikat Patola",
    weaveType: "Patan Patola",
    material: "Chinese Grade-A Silk, Natural Dyes",
    region: "Patan, Gujarat",
    image: "https://images.unsplash.com/photo-1561053720-76cd73ff22c3?auto=format&fit=crop&w=800&q=80",
    tagline: "The canvas of colors that never fades.",
    productionDate: "2026-01-20",
    giTag: "GI-Registered No. 202",
    sustainabilityScore: 99,
    careInstructions: "Dry clean only. Heirloom item - handle with extreme care.",
    story: "Manoj Salvi represents one of the only three remaining families who know how to weave authentic Patan Patola. Every thread of warp and weft is dyed individually using natural colors like turmeric, madder, cochineal, and indigo. The weaving is so perfect that the saree is completely reversible with identical clarity and vibrancy on both sides.",
    weaver: {
      id: "weav-004",
      name: "Manoj Salvi",
      age: 45,
      village: "Patan",
      state: "Gujarat",
      experience: 22,
      rating: 5.0,
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&h=400&q=80",
      bio: "Manoj maintains the Salvi family legacy which dates back to the 12th century under King Kumarpal. He works in a living-museum environment, introducing global travelers to the unparalleled skill of Patola handweaving."
    },
    blockchainHash: "0x77d8ef0b3950efcf8c3a9d09bfbe930ab78f24b17aef92cdbe3c7a0d4c81fa79e",
    certifications: {
      giTagNumber: "GI-202-TX-0038",
      handloomMark: "HLM-2026-30291",
      silkMark: "SMO-8821-P"
    },
    sustainability: {
      carbonFootprint: "0.2 kg CO2e (100% manual process, zero machines)",
      dyesUsed: "100% natural organic dyes derived from plants, shells, and roots",
      artisanEarning: "₹1,20,000 premium direct artist family share (heirloom grade)"
    },
    specifications: {
      warpWeft: "8-Ply hand-reeled pure silk threads",
      timeTaken: "180 Days (6 Months)",
      technique: "Double Ikat tie-dye on oblique bamboo handloom"
    }
  },
  {
    id: "prod-005",
    name: "Chanderi Sheer Silk-Cotton Saree",
    weaveType: "Chanderi",
    material: "Fine Mulberry Silk Warp & 120s Cotton Weft",
    region: "Chanderi, Madhya Pradesh",
    image: "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?auto=format&fit=crop&w=800&q=80",
    tagline: "Woven wind, light as a summer breeze.",
    productionDate: "2026-05-28",
    giTag: "GI-Registered No. 7",
    sustainabilityScore: 94,
    careInstructions: "Dry clean or extremely gentle handwash with baby shampoo. Do not wring.",
    story: "Celebrated since the Mughal era, Chanderi sarees are known for their gossamer-like transparency and light weight. Shabnam Bee weaves this saree using high-twist cotton and silk, interspersed with golden zari. The result is a shimmering surface resembling starry skies.",
    weaver: {
      id: "weav-005",
      name: "Shabnam Bee",
      age: 34,
      village: "Pranpur",
      state: "Madhya Pradesh",
      experience: 12,
      rating: 4.7,
      photo: "https://images.unsplash.com/photo-1534751516642-a131ffd473fd?auto=format&fit=crop&w=400&h=400&q=80",
      bio: "Shabnam has broken traditional glass ceilings to become an independent master-weaver. She runs a local cooperative training young girls to design contemporary minimalist patterns on traditional Chanderi looms."
    },
    blockchainHash: "0x23a6f10c00de51df843a9d09bfbe930ab78f24b17aef92cdbe3c7a0d4c81fa79e",
    certifications: {
      giTagNumber: "GI-07-TX-1092",
      handloomMark: "HLM-2026-44821",
      silkMark: "SMO-3420-C"
    },
    sustainability: {
      carbonFootprint: "0.25 kg CO2e",
      dyesUsed: "Safe eco-friendly direct pigments",
      artisanEarning: "₹12,400 direct credit from rural development bank"
    },
    specifications: {
      warpWeft: "13/15 Denier Pure Silk Warp, 120s Superfine Cotton Weft",
      timeTaken: "8 Days",
      technique: "Throw-shuttle pit loom weaving"
    }
  },
  {
    id: "prod-006",
    name: "Phulia Fine Muslin Jamdani",
    weaveType: "Phulia Jamdani",
    material: "100s combed Giza Organic Cotton",
    region: "Phulia, West Bengal",
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=800&q=80",
    tagline: "Intricate floral tapestries floating in air.",
    productionDate: "2026-06-18",
    giTag: "GI-Registered No. 104",
    sustainabilityScore: 96,
    careInstructions: "Hand wash in cold water with liquid soap. Lay flat to dry; do not wring.",
    story: "Often compared to 'woven mist', the Phulia Jamdani is woven using the supplementary weft technique. Subir Basak inserts individual colored threads into the fine warp by hand using a small bamboo needle (Kandla), creating intricate floral motifs that appear to float on the sheer cotton canvas.",
    weaver: {
      id: "weav-006",
      name: "Subir Basak",
      age: 41,
      village: "Phulia",
      state: "West Bengal",
      experience: 20,
      rating: 4.85,
      photo: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=400&h=400&q=80",
      bio: "Subir carries the rich legacy of Tangail-Jamdani weavers who migrated during the Partition. He is known for using organic cotton and planting indigenous trees around his workshop to neutralize water-waste."
    },
    blockchainHash: "0xb4a91cf0728ef1d23ef843a9d09bfbe930ab78f24b17aef92cdbe3c7a0d4c81fa",
    certifications: {
      giTagNumber: "GI-104-TX-9982",
      handloomMark: "HLM-2026-55928",
      silkMark: "N/A (100% Premium Muslin Cotton)"
    },
    sustainability: {
      carbonFootprint: "0.12 kg CO2e",
      dyesUsed: "Azo-free organic vegetable dyes",
      artisanEarning: "₹15,000 standard cooperative monthly wage guarantee"
    },
    specifications: {
      warpWeft: "120s Premium Combed Cotton Warp & Weft",
      timeTaken: "18 Days",
      technique: "Discontinuous supplementary weft (hand-carved bamboo bobbins)"
    }
  },
  {
    id: "prod-007",
    name: "Kani Kashmiri Pashmina Heritage Shawl",
    weaveType: "Kani Pashmina",
    material: "100% Pure Ladakhi Changthangi Pashmina Cashmere",
    region: "Srinagar, Jammu & Kashmir",
    image: "https://images.unsplash.com/photo-1520006403909-838d6b92c22e?auto=format&fit=crop&w=800&q=80",
    tagline: "Woven poetry from the snowpeaks of Ladakh.",
    productionDate: "2026-03-05",
    giTag: "GI-Registered No. 46",
    sustainabilityScore: 98,
    careInstructions: "Professional dry clean only. Store in a cedar wood box wrapped in acid-free tissue paper.",
    story: "Bashir Ahmad weaves this masterpiece using the Kani technique, where instead of a shuttle, tiny wooden spool-pins (Kanis) wound with Pashmina yarn are used. The entire design is coded into a traditional written script called 'Taleem', which is read out loud or deciphered line by line to create royal paisleys that take over six months to complete.",
    weaver: {
      id: "weav-007",
      name: "Bashir Ahmad",
      age: 57,
      village: "Kanihama",
      state: "Jammu & Kashmir",
      experience: 35,
      rating: 4.98,
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80",
      bio: "Bashir is one of the last master weavers who can decode the complex ancient Kashmiri Taleem script. He is dedicated to raising wages for Ladakhi Changpa nomadic goat-herders who harvest the raw Pashmina wool in freezing Himalayan altitudes."
    },
    blockchainHash: "0x12c4f820de0d01bc7ae943a9d09bfbe930ab78f24b17aef92cdbe3c7a0d4c81fa7",
    certifications: {
      giTagNumber: "GI-46-TX-0019",
      handloomMark: "HLM-2026-11824",
      silkMark: "N/A (100% Pure Pashmina Wool)"
    },
    sustainability: {
      carbonFootprint: "0.3 kg CO2e (strictly hand-combed animal-safe fibers)",
      dyesUsed: "Saffron, walnut shells, wild saffron, and tea leaves natural dyes",
      artisanEarning: "₹85,000 direct payment from Kashmiri Artisan Guild"
    },
    specifications: {
      warpWeft: "120s Count Pure Hand-combed Kashmir Pashmina",
      timeTaken: "150 Days (5 Months)",
      technique: "Kani weaving with up to 150 wooden bobbins simultaneously"
    }
  },
  {
    id: "prod-008",
    name: "Sambalpuri Organic Bandha Saree",
    weaveType: "Sambalpuri Bandha",
    material: "Pure Handspun Desi Cotton",
    region: "Sambalpur, Odisha",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
    tagline: "Ancient symbols bound by thread and dye.",
    productionDate: "2026-06-10",
    giTag: "GI-Registered No. 22",
    sustainabilityScore: 96,
    careInstructions: "Cold wash separately with mild liquid detergent. Dry flat in shade.",
    story: "Woven by Rabindra Meher, this Sambalpuri Bandha saree features iconic animal, floral, and shell motifs. The warp and weft are individually tie-dyed using forest extracts. The dense weave is incredibly durable, and the motifs represent the rich spiritual relationship of Odisha's communities with nature.",
    weaver: {
      id: "weav-008",
      name: "Rabindra Meher",
      age: 46,
      village: "Barpali",
      state: "Odisha",
      experience: 24,
      rating: 4.82,
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&q=80",
      bio: "Rabindra operates five looms in his village and is a passionate advocate of organic cotton cultivation. He collaborates with state forest departments to sustainably harvest wild dye-plants and fruits, reducing the village's footprint."
    },
    blockchainHash: "0x992cf1a0072efd83cf843a9d09bfbe930ab78f24b17aef92cdbe3c7a0d4c81fa79e",
    certifications: {
      giTagNumber: "GI-22-TX-5049",
      handloomMark: "HLM-2026-66721",
      silkMark: "N/A (100% Pure Organic Cotton)"
    },
    sustainability: {
      carbonFootprint: "0.18 kg CO2e",
      dyesUsed: "Dyes sourced sustainably from forest roots, bark, and leaves",
      artisanEarning: "₹14,900 direct payout via State Weaver Cooperative Bank"
    },
    specifications: {
      warpWeft: "2/60s pure organic combed cotton",
      timeTaken: "16 Days",
      technique: "Single Ikat tie-dye on wooden frame loom"
    }
  }
];

// --- STORAGE HELPER LOGIC ---
const LoomLinkStorage = {
  getProducts: function() {
    const stored = localStorage.getItem('loomlink_products');
    if (!stored) {
      localStorage.setItem('loomlink_products', JSON.stringify(SEED_PRODUCTS));
      return SEED_PRODUCTS;
    }
    return JSON.parse(stored);
  },

  setProducts: function(products) {
    localStorage.setItem('loomlink_products', JSON.stringify(products));
  },

  getProductById: function(id) {
    const products = this.getProducts();
    return products.find(p => p.id === id) || products[0];
  },

  getWeaverById: function(id) {
    const products = this.getProducts();
    for (let p of products) {
      if (p.weaver && p.weaver.id === id) {
        return p.weaver;
      }
    }
    return SEED_PRODUCTS[0].weaver;
  },

  registerProduct: function(productData) {
    const products = this.getProducts();
    
    // Create new structured product
    const newId = "prod-" + String(products.length + 1).padStart(3, '0');
    const newWeaverId = "weav-" + String(products.length + 1).padStart(3, '0');
    
    // Fallback images
    const fallbackImage = "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80";
    const fallbackWeaverPhoto = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80";

    const newProduct = {
      id: newId,
      name: productData.name,
      weaveType: productData.weaveType,
      material: productData.material,
      region: productData.region,
      image: fallbackImage,
      tagline: productData.tagline || "Handcrafted authentic Indian heritage.",
      productionDate: productData.productionDate || new Date().toISOString().split('T')[0],
      giTag: productData.giTag || "GI-Registered Pending",
      sustainabilityScore: parseInt(productData.sustainabilityScore) || 95,
      careInstructions: productData.careInstructions || "Dry clean or handwash with care.",
      story: productData.story || "A beautiful representation of local craft passed down generations.",
      weaver: {
        id: newWeaverId,
        name: productData.weaverName || "Local Handloom Artisan",
        age: parseInt(productData.weaverAge) || 40,
        village: productData.village || "Rural Artisan Hub",
        state: productData.region.split(',')[1]?.trim() || "India",
        experience: parseInt(productData.weaverExperience) || 15,
        rating: 4.8,
        photo: fallbackWeaverPhoto,
        bio: productData.weaverBio || "Artisan weaver dedicated to preserving historical techniques."
      },
      blockchainHash: "0x" + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join(''),
      certifications: {
        giTagNumber: productData.giTagNumber || "GI-PENDING-" + Math.floor(Math.random() * 9000 + 1000),
        handloomMark: "HLM-2026-" + Math.floor(Math.random() * 90000 + 10000),
        silkMark: productData.material.toLowerCase().includes('silk') ? "SMO-" + Math.floor(Math.random() * 9000 + 1000) + "-S" : "N/A"
      },
      sustainability: {
        carbonFootprint: "0.2 kg CO2e (Manual handloom process)",
        dyesUsed: "Organic direct and natural vegetable dyes",
        artisanEarning: "₹15,200 direct fair trade payout"
      },
      specifications: {
        warpWeft: "Double count hand-reeled threads",
        timeTaken: productData.timeTaken || "12 Days",
        technique: productData.weaveType + " Traditional Loom"
      }
    };

    products.push(newProduct);
    this.setProducts(products);
    return newProduct;
  },

  getSelectedProductId: function() {
    return localStorage.getItem('selected_product_id') || "prod-001";
  },

  setSelectedProductId: function(id) {
    localStorage.setItem('selected_product_id', id);
  },

  getSelectedWeaverId: function() {
    return localStorage.getItem('selected_weaver_id') || "weav-001";
  },

  setSelectedWeaverId: function(id) {
    localStorage.setItem('selected_weaver_id', id);
  },

  getUserSession: function() {
    const user = localStorage.getItem('loomlink_user');
    if (!user) return null;
    return JSON.parse(user);
  },

  setUserSession: function(userObj) {
    localStorage.setItem('loomlink_user', JSON.stringify(userObj));
  },

  clearUserSession: function() {
    localStorage.removeItem('loomlink_user');
  }
};

// --- DYNAMIC PAGE INJECTIONS ---
document.addEventListener('DOMContentLoaded', () => {
  // Ensure seed products exist
  LoomLinkStorage.getProducts();

  // Run page controllers based on elements in page
  initGlobalHeader();
  initPageControllers();
  
  // Re-run lucide icons to parse any dynamically created data-lucide tags
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
});

// --- GLOBAL HEADER CONTROLLER ---
function initGlobalHeader() {
  const headerContainer = document.getElementById('global-header');
  if (!headerContainer) return;

  const user = LoomLinkStorage.getUserSession();
  const userName = user ? user.name : "Guest";
  const userInitials = userName.substring(0, 2).toUpperCase();

  // Build high quality Material Design 3 styled navbar
  headerContainer.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16 items-center">
        <!-- Logo and Brand -->
        <a href="index.html" class="flex items-center space-x-3 group">
          <div class="w-10 h-10 rounded-xl bg-[#E67E22] flex items-center justify-center text-white font-bold md-shadow-1 group-hover:scale-105 transition-transform">
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div class="flex flex-col">
            <span class="text-xl font-bold tracking-tight text-white group-hover:text-[#E67E22] transition-colors">LoomLink</span>
            <span class="text-[10px] text-[#FAF7F0] opacity-80 uppercase tracking-widest font-semibold leading-none">Digital Passport</span>
          </div>
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex space-x-1 items-center">
          <a href="dashboard.html" class="nav-pill px-4 py-2 text-sm font-medium text-white hover:text-[#E67E22] transition-colors rounded-full hover:bg-white/10 ${isActivePage('dashboard') ? 'active text-[#E67E22]' : ''}">Home</a>
          <a href="products.html" class="nav-pill px-4 py-2 text-sm font-medium text-white hover:text-[#E67E22] transition-colors rounded-full hover:bg-white/10 ${isActivePage('products') ? 'active text-[#E67E22]' : ''}">Browse Products</a>
          <a href="scanner.html" class="nav-pill px-4 py-2 text-sm font-medium text-white hover:text-[#E67E22] transition-colors rounded-full hover:bg-white/10 ${isActivePage('scanner') ? 'active text-[#E67E22]' : ''}">Scan QR</a>
          <a href="about.html" class="nav-pill px-4 py-2 text-sm font-medium text-white hover:text-[#E67E22] transition-colors rounded-full hover:bg-white/10 ${isActivePage('about') ? 'active text-[#E67E22]' : ''}">About</a>
          <a href="contact.html" class="nav-pill px-4 py-2 text-sm font-medium text-white hover:text-[#E67E22] transition-colors rounded-full hover:bg-white/10 ${isActivePage('contact') ? 'active text-[#E67E22]' : ''}">Contact</a>
          <a href="faq.html" class="nav-pill px-4 py-2 text-sm font-medium text-white hover:text-[#E67E22] transition-colors rounded-full hover:bg-white/10 ${isActivePage('faq') ? 'active text-[#E67E22]' : ''}">FAQ</a>
        </nav>

        <!-- Right Side Actions -->
        <div class="flex items-center space-x-3">
          <a href="register.html" class="hidden sm:inline-flex items-center space-x-1 px-4 py-2 rounded-full text-xs font-semibold bg-[#E67E22] text-white hover:bg-[#d35400] md-shadow-1 hover:md-shadow-2 transition-all">
            <i class="w-3 h-3 mr-1" data-lucide="plus-circle"></i> Register Craft
          </a>

          ${user ? `
            <div class="flex items-center space-x-3">
              <div class="text-right hidden sm:block">
                <p class="text-xs text-white font-medium">${user.name}</p>
                <p class="text-[10px] text-white opacity-60">Verified Artisan</p>
              </div>
              <div class="w-10 h-10 rounded-full bg-[#2E8B57] text-white font-bold flex items-center justify-center border-2 border-white/20 md-shadow-1 cursor-pointer hover:scale-105 transition-transform" id="header-avatar" title="Sign Out">
                ${userInitials}
              </div>
            </div>
          ` : `
            <a href="login.html" class="px-5 py-2 text-xs font-semibold rounded-full bg-white text-[#1E3A5F] hover:bg-[#FAF7F0] border border-white/20 transition-all md-shadow-1">
              Sign In
            </a>
          `}

          <!-- Mobile Menu Button -->
          <button class="md:hidden p-2 text-white hover:text-[#E67E22] transition-colors" id="mobile-menu-btn">
            <i class="w-6 h-6" data-lucide="menu"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Drawer Navigation -->
    <div class="hidden md:hidden bg-[#1E3A5F] border-t border-white/10 px-4 py-3 space-y-1 transition-all" id="mobile-drawer">
      <a href="dashboard.html" class="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-white/10 ${isActivePage('dashboard') ? 'bg-white/10 text-[#E67E22]' : ''}">Home Dashboard</a>
      <a href="products.html" class="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-white/10 ${isActivePage('products') ? 'bg-white/10 text-[#E67E22]' : ''}">Browse Catalog</a>
      <a href="scanner.html" class="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-white/10 ${isActivePage('scanner') ? 'bg-white/10 text-[#E67E22]' : ''}">Scan QR Code</a>
      <a href="about.html" class="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-white/10 ${isActivePage('about') ? 'bg-white/10 text-[#E67E22]' : ''}">About LoomLink</a>
      <a href="contact.html" class="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-white/10 ${isActivePage('contact') ? 'bg-white/10 text-[#E67E22]' : ''}">Contact Us</a>
      <a href="faq.html" class="block px-3 py-2 rounded-lg text-sm font-medium text-white hover:bg-white/10 ${isActivePage('faq') ? 'bg-white/10 text-[#E67E22]' : ''}">FAQ Helpline</a>
      <a href="register.html" class="flex items-center px-3 py-2 rounded-lg text-sm font-bold text-white bg-[#E67E22] hover:bg-[#d35400]">
        <i class="w-4 h-4 mr-2" data-lucide="plus-circle"></i> Register New Saree
      </a>
    </div>
  `;

  // Drawer Toggle Handler
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      drawer.classList.toggle('hidden');
    });
  }

  // Logout Handler
  const avatar = document.getElementById('header-avatar');
  if (avatar) {
    avatar.addEventListener('click', () => {
      if (confirm("Would you like to sign out of LoomLink?")) {
        LoomLinkStorage.clearUserSession();
        window.location.href = "index.html";
      }
    });
  }
}

function isActivePage(pageName) {
  return window.location.pathname.includes(pageName);
}


// --- PAGE SPECIFIC CONTROLLER SETUP ---
function initPageControllers() {
  // 1. Landing page controller (index.html)
  if (document.getElementById('landing-page-indicator')) {
    initLandingPageController();
  }

  // 2. Login page controller (login.html)
  if (document.getElementById('login-page-indicator')) {
    initLoginPageController();
  }

  // 3. Home Dashboard (dashboard.html)
  if (document.getElementById('dashboard-page-indicator')) {
    initDashboardPageController();
  }

  // 4. Products Catalog (products.html)
  if (document.getElementById('products-page-indicator')) {
    initProductsPageController();
  }

  // 5. Product Details (product.html)
  if (document.getElementById('product-details-page-indicator')) {
    initProductDetailsController();
  }

  // 6. QR Scanner simulation (scanner.html)
  if (document.getElementById('scanner-page-indicator')) {
    initScannerController();
  }

  // 7. Digital Product Passport (passport.html)
  if (document.getElementById('passport-page-indicator')) {
    initPassportController();
  }

  // 8. Weaver Profile (weaver.html)
  if (document.getElementById('weaver-page-indicator')) {
    initWeaverController();
  }

  // 9. Register Product (register.html)
  if (document.getElementById('register-page-indicator')) {
    initRegisterController();
  }
}


// --- 1. LANDING PAGE ---
function initLandingPageController() {
  // Add some micro-animations, counters, or actions
  const launchBtn = document.getElementById('hero-launch-btn');
  if (launchBtn) {
    launchBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const userObj = LoomLinkStorage.getUserSession();
      if (userObj) {
        window.location.href = "dashboard.html";
      } else {
        window.location.href = "login.html";
      }
    });
  }
}


// --- 2. LOGIN PAGE ---
function initLoginPageController() {
  const googleBtn = document.getElementById('google-login-btn');
  const phoneBtn = document.getElementById('phone-login-btn');
  const guestBtn = document.getElementById('guest-login-btn');

  const storeAndRedirect = (userName, email, role = "Guest") => {
    LoomLinkStorage.setUserSession({
      name: userName,
      email: email,
      role: role
    });
    window.location.href = "dashboard.html";
  };

  if (googleBtn) {
    googleBtn.addEventListener('click', () => {
      googleBtn.innerHTML = `<span class="animate-spin mr-2">⏳</span> Connecting to Google...`;
      setTimeout(() => {
        storeAndRedirect("Aditya Verma", "aditya.verma@gmail.com", "Buyer");
      }, 1000);
    });
  }

  if (phoneBtn) {
    phoneBtn.addEventListener('click', () => {
      const phoneNumber = prompt("Enter your 10-digit Phone Number:", "+91 98765 43210");
      if (phoneNumber) {
        phoneBtn.innerHTML = `⏳ Verifying OTP...`;
        setTimeout(() => {
          storeAndRedirect("Sanjay Meher", "sanjay.m@weaver.coop", "Artisan");
        }, 1200);
      }
    });
  }

  if (guestBtn) {
    guestBtn.addEventListener('click', () => {
      storeAndRedirect("Guest Explorer", "explorer@loomlink.org", "Guest");
    });
  }
}


// --- 3. HOME DASHBOARD ---
function initDashboardPageController() {
  const user = LoomLinkStorage.getUserSession();
  
  // Custom Welcome Card Data
  const welcomeTitle = document.getElementById('dashboard-welcome-title');
  const welcomeRole = document.getElementById('dashboard-welcome-role');
  if (welcomeTitle) {
    welcomeTitle.innerText = user ? `Welcome, ${user.name}` : "Welcome, Handloom Patron";
  }
  if (welcomeRole) {
    welcomeRole.innerText = user ? `Logged in as LoomLink Verified ${user.role}` : "Logged in as Guest Explorer";
  }

  // Render Dynamic Carousel
  const products = LoomLinkStorage.getProducts();
  const carousel = document.getElementById('featured-products-carousel');
  if (carousel) {
    carousel.innerHTML = '';
    // Show top 4 products
    products.slice(0, 4).forEach(prod => {
      const pCard = document.createElement('div');
      pCard.className = "bg-white rounded-3xl p-4 md-shadow-1 hover-card border border-stone-100 flex flex-col justify-between";
      pCard.innerHTML = `
        <div>
          <div class="relative w-full h-44 rounded-2xl overflow-hidden bg-stone-100 mb-3">
            <img src="${prod.image}" alt="${prod.name}" class="w-full h-full object-cover">
            <div class="absolute top-2 right-2 px-2 py-1 rounded-full bg-[#2E8B57]/90 text-white text-[10px] font-bold flex items-center">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-300 mr-1 animate-pulse"></span>
              Verified ${prod.sustainabilityScore}%
            </div>
          </div>
          <span class="text-xs font-semibold text-[#E67E22] tracking-wider uppercase">${prod.weaveType}</span>
          <h4 class="font-bold text-base text-[#1E3A5F] line-clamp-1 mt-1">${prod.name}</h4>
          <p class="text-xs text-stone-500 line-clamp-2 mt-1 mb-3">${prod.tagline}</p>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-stone-100">
          <div class="flex items-center space-x-2">
            <img src="${prod.weaver.photo}" alt="${prod.weaver.name}" class="w-6 h-6 rounded-full object-cover border border-[#E67E22]">
            <span class="text-[11px] font-medium text-stone-700">${prod.weaver.name}</span>
          </div>
          <button onclick="viewProduct('${prod.id}')" class="p-2 bg-[#FAF7F0] text-[#1E3A5F] hover:bg-[#E67E22] hover:text-white rounded-full transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </button>
        </div>
      `;
      carousel.appendChild(pCard);
    });
  }

  // Render Trending Weavers
  const weaversContainer = document.getElementById('trending-weavers-container');
  if (weaversContainer) {
    weaversContainer.innerHTML = '';
    // Pull weavers from unique products
    const seenWeavers = new Set();
    const weavers = [];
    products.forEach(p => {
      if (!seenWeavers.has(p.weaver.id)) {
        seenWeavers.add(p.weaver.id);
        weavers.push(p.weaver);
      }
    });

    weavers.slice(0, 3).forEach(w => {
      const wCard = document.createElement('div');
      wCard.className = "flex items-center justify-between p-4 bg-white rounded-2xl md-shadow-1 hover-card border border-stone-100";
      wCard.innerHTML = `
        <div class="flex items-center space-x-3">
          <img src="${w.photo}" alt="${w.name}" class="w-12 h-12 rounded-full object-cover border-2 border-[#1E3A5F]">
          <div>
            <h4 class="font-bold text-sm text-[#1E3A5F]">${w.name}</h4>
            <p class="text-xs text-stone-500">${w.village}, ${w.state}</p>
            <div class="flex items-center mt-0.5 space-x-2">
              <span class="text-[10px] text-[#E67E22] font-semibold">${w.experience} Yrs Exp</span>
              <span class="text-[10px] text-stone-400">•</span>
              <span class="text-[10px] text-amber-500 font-bold flex items-center">★ ${w.rating}</span>
            </div>
          </div>
        </div>
        <button onclick="viewWeaver('${w.id}')" class="px-3 py-1.5 text-xs font-semibold bg-[#FAF7F0] text-[#1E3A5F] border border-[#1E3A5F]/10 rounded-full hover:bg-[#1E3A5F] hover:text-white transition-colors">
          View Bio
        </button>
      `;
      weaversContainer.appendChild(wCard);
    });
  }
}

// Global functions exposed to window so inline onclick works
window.viewProduct = function(id) {
  LoomLinkStorage.setSelectedProductId(id);
  window.location.href = "product.html";
};

window.viewWeaver = function(id) {
  LoomLinkStorage.setSelectedWeaverId(id);
  window.location.href = "weaver.html";
};


// --- 4. PRODUCT CATALOG ---
function initProductsPageController() {
  const products = LoomLinkStorage.getProducts();
  const catalogGrid = document.getElementById('catalog-grid');
  const searchInput = document.getElementById('catalog-search');
  const regionFilter = document.getElementById('filter-region');
  const weaveFilter = document.getElementById('filter-weave');

  // Populate dynamic dropdown options from seed data
  if (regionFilter && weaveFilter) {
    const states = [...new Set(products.map(p => p.weaver.state))];
    states.forEach(st => {
      const opt = document.createElement('option');
      opt.value = st;
      opt.textContent = st;
      regionFilter.appendChild(opt);
    });

    const weaves = [...new Set(products.map(p => p.weaveType))];
    weaves.forEach(wv => {
      const opt = document.createElement('option');
      opt.value = wv;
      opt.textContent = wv;
      weaveFilter.appendChild(opt);
    });
  }

  // Core Render Function
  const renderCatalog = (filteredList) => {
    if (!catalogGrid) return;
    catalogGrid.innerHTML = '';

    if (filteredList.length === 0) {
      catalogGrid.innerHTML = `
        <div class="col-span-full py-12 text-center bg-white rounded-3xl p-8 border border-stone-200">
          <i class="w-12 h-12 mx-auto text-stone-300 mb-3" data-lucide="package-search"></i>
          <h4 class="font-bold text-lg text-stone-700">No Masterpieces Found</h4>
          <p class="text-sm text-stone-500 mt-1">Try adjusting your search keywords or active filters.</p>
        </div>
      `;
      if (typeof lucide !== 'undefined') lucide.createIcons();
      return;
    }

    filteredList.forEach(prod => {
      const colCard = document.createElement('div');
      colCard.className = "bg-white rounded-3xl overflow-hidden md-shadow-1 hover-card border border-stone-100 flex flex-col justify-between";
      colCard.innerHTML = `
        <div>
          <div class="relative w-full h-52 bg-stone-100">
            <img src="${prod.image}" alt="${prod.name}" class="w-full h-full object-cover">
            <div class="absolute top-3 left-3 bg-[#1E3A5F]/95 text-[#FAF7F0] px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
              ${prod.weaveType}
            </div>
            <div class="absolute bottom-3 right-3 bg-[#FAF7F0] text-stone-800 text-[10px] font-bold px-2.5 py-1 rounded-full border border-stone-200 shadow-sm flex items-center space-x-1">
              <span class="w-2 h-2 rounded-full bg-emerald-500 mr-1"></span>
              Score: ${prod.sustainabilityScore}%
            </div>
          </div>
          <div class="p-5">
            <span class="text-xs text-[#E67E22] font-semibold flex items-center">
              <i class="w-3.5 h-3.5 mr-1" data-lucide="map-pin"></i> ${prod.region}
            </span>
            <h3 class="font-bold text-lg text-[#1E3A5F] mt-1.5 leading-tight line-clamp-1">${prod.name}</h3>
            <p class="text-xs text-stone-500 line-clamp-2 mt-2 leading-relaxed">${prod.tagline}</p>
          </div>
        </div>
        <div class="px-5 pb-5 pt-3 border-t border-stone-50/80 flex items-center justify-between">
          <div class="flex items-center space-x-2">
            <img src="${prod.weaver.photo}" alt="${prod.weaver.name}" class="w-7 h-7 rounded-full object-cover border border-[#E67E22]">
            <div class="flex flex-col">
              <span class="text-[11px] font-semibold text-stone-700 leading-none">${prod.weaver.name}</span>
              <span class="text-[9px] text-stone-400">${prod.weaver.village}</span>
            </div>
          </div>
          <div class="flex space-x-1.5">
            <button onclick="viewProduct('${prod.id}')" class="p-2 rounded-full bg-[#1E3A5F] text-white hover:bg-[#E67E22] transition-colors md-shadow-1" title="View Details">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
            </button>
            <button onclick="viewPassport('${prod.id}')" class="p-2 rounded-full bg-[#E67E22] text-white hover:bg-[#1E3A5F] transition-colors md-shadow-1" title="Digital Passport">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            </button>
          </div>
        </div>
      `;
      catalogGrid.appendChild(colCard);
    });

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  };

  // Bind Listeners
  if (searchInput || regionFilter || weaveFilter) {
    const handleFilter = () => {
      const q = searchInput.value.toLowerCase();
      const region = regionFilter.value;
      const weave = weaveFilter.value;

      const filtered = products.filter(p => {
        const matchesQuery = p.name.toLowerCase().includes(q) || 
                             p.tagline.toLowerCase().includes(q) || 
                             p.weaver.name.toLowerCase().includes(q);
        const matchesRegion = !region || p.weaver.state === region;
        const matchesWeave = !weave || p.weaveType === weave;
        return matchesQuery && matchesRegion && matchesWeave;
      });

      renderCatalog(filtered);
    };

    searchInput.addEventListener('input', handleFilter);
    regionFilter.addEventListener('change', handleFilter);
    weaveFilter.addEventListener('change', handleFilter);
  }

  // Initial Load
  renderCatalog(products);
}

window.viewPassport = function(id) {
  LoomLinkStorage.setSelectedProductId(id);
  window.location.href = "passport.html";
};


// --- 5. PRODUCT DETAILS ---
function initProductDetailsController() {
  const selectedId = LoomLinkStorage.getSelectedProductId();
  const prod = LoomLinkStorage.getProductById(selectedId);

  // Dynamic Data Binding
  document.getElementById('det-name').innerText = prod.name;
  document.getElementById('det-tagline').innerText = prod.tagline;
  document.getElementById('det-weave-badge').innerText = prod.weaveType;
  document.getElementById('det-origin').innerHTML = `<i class="w-4 h-4 text-[#E67E22] mr-1" data-lucide="map-pin"></i> ${prod.region}`;
  document.getElementById('det-image').src = prod.image;
  document.getElementById('det-image').alt = prod.name;
  
  document.getElementById('det-material').innerText = prod.material;
  document.getElementById('det-technique').innerText = prod.specifications.technique;
  document.getElementById('det-production-date').innerText = prod.productionDate;
  document.getElementById('det-gi-tag').innerText = prod.giTag;
  
  document.getElementById('det-story').innerText = prod.story;
  document.getElementById('det-care').innerText = prod.careInstructions;
  document.getElementById('det-sustainability-score').innerText = prod.sustainabilityScore + "%";
  document.getElementById('det-sustainability-score-bar').style.width = prod.sustainabilityScore + "%";

  // Bind Weaver Short Profile
  document.getElementById('det-weaver-name').innerText = prod.weaver.name;
  document.getElementById('det-weaver-bio').innerText = prod.weaver.bio;
  document.getElementById('det-weaver-photo').src = prod.weaver.photo;
  document.getElementById('det-weaver-photo').alt = prod.weaver.name;
  document.getElementById('det-weaver-loc').innerText = `${prod.weaver.village}, ${prod.weaver.state}`;
  document.getElementById('det-weaver-exp').innerText = `${prod.weaver.experience} Years Experience`;

  // Dynamic QR Passport link code and click events
  document.getElementById('det-passport-btn').addEventListener('click', () => {
    LoomLinkStorage.setSelectedProductId(prod.id);
    window.location.href = "passport.html";
  });

  document.getElementById('det-weaver-btn').addEventListener('click', () => {
    LoomLinkStorage.setSelectedWeaverId(prod.weaver.id);
    window.location.href = "weaver.html";
  });
}


// --- 6. INTERACTIVE SCANNER ---
function initScannerController() {
  const scanBtn = document.getElementById('initiate-scan-btn');
  const scanOverlay = document.getElementById('scanner-overlay-status');
  const scanTitle = document.getElementById('scanner-sub-title');
  const products = LoomLinkStorage.getProducts();

  if (scanBtn) {
    scanBtn.addEventListener('click', () => {
      // Begin simulation
      scanBtn.disabled = true;
      scanBtn.innerHTML = `⏳ INITIALIZING CALIBRATION...`;
      scanTitle.innerText = "Aligning Optical Lenses with Security Thread QR Code...";
      
      // Inject scanning line dynamically
      const scannerBox = document.querySelector('.scanner-container');
      const laser = document.createElement('div');
      laser.className = 'scanner-laser';
      scannerBox.appendChild(laser);

      setTimeout(() => {
        scanBtn.innerHTML = `📡 CONNECTING SECURE BLOCKCHAIN...`;
        scanTitle.innerText = "Interrogating GI Tag certificate ledgers on Polygon...";
      }, 1200);

      setTimeout(() => {
        // Pick random product for fun
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        LoomLinkStorage.setSelectedProductId(randomProduct.id);
        
        scanBtn.innerHTML = `✅ DECRYPTED SUCCESSFULLY!`;
        scanTitle.innerText = "Decrypted Signature! Redirecting to Heritage Passport...";
        
        // Show success banner
        if (scanOverlay) {
          scanOverlay.innerHTML = `
            <div class="absolute inset-0 bg-[#2E8B57]/95 flex flex-col items-center justify-center p-6 text-center text-white z-20 rounded-2xl animate-fade-in">
              <svg class="w-16 h-16 text-emerald-300 mb-2 animate-bounce" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
              <h4 class="text-xl font-bold">LoomLink Authentic Passport Decrypted</h4>
              <p class="text-xs text-stone-100 mt-1 max-w-xs">SHA-256 Ledger Verified: Authenticity indicators confirmed by Ministry of Textiles GI registry.</p>
            </div>
          `;
        }

        // Redirect
        setTimeout(() => {
          window.location.href = "passport.html";
        }, 1500);

      }, 2500);
    });
  }
}


// --- 7. DIGITAL PRODUCT PASSPORT ---
function initPassportController() {
  const selectedId = LoomLinkStorage.getSelectedProductId();
  const prod = LoomLinkStorage.getProductById(selectedId);

  // Bind Core Info
  document.getElementById('pass-name').innerText = prod.name;
  document.getElementById('pass-tagline').innerText = prod.tagline;
  document.getElementById('pass-id-badge').innerText = `ID: ${prod.id.toUpperCase()}`;
  document.getElementById('pass-image').src = prod.image;
  document.getElementById('pass-image').alt = prod.name;

  // Bind Weaver Details
  document.getElementById('pass-weaver-name').innerText = prod.weaver.name;
  document.getElementById('pass-weaver-village').innerText = `${prod.weaver.village}, ${prod.weaver.state}`;
  document.getElementById('pass-weaver-photo').src = prod.weaver.photo;
  document.getElementById('pass-weaver-photo').alt = prod.weaver.name;

  // Technical Specs
  document.getElementById('pass-materials').innerText = prod.material;
  document.getElementById('pass-technique').innerText = prod.specifications.technique;
  document.getElementById('pass-date').innerText = prod.productionDate;
  document.getElementById('pass-gi-tag').innerText = prod.giTag;
  
  // Sustainability
  document.getElementById('pass-sust-score').innerText = `${prod.sustainabilityScore}%`;
  document.getElementById('pass-carbon').innerText = prod.sustainability.carbonFootprint;
  document.getElementById('pass-dyes').innerText = prod.sustainability.dyesUsed;
  document.getElementById('pass-earning').innerText = prod.sustainability.artisanEarning;

  // Detailed story and blockchain hash
  document.getElementById('pass-story').innerText = prod.story;
  document.getElementById('pass-blockchain-hash').innerText = prod.blockchainHash;

  // Real-time verification certificate numbers
  document.getElementById('cert-gi-num').innerText = prod.certifications.giTagNumber;
  document.getElementById('cert-hlm-num').innerText = prod.certifications.handloomMark;
  document.getElementById('cert-smk-num').innerText = prod.certifications.silkMark;

  // Download Certificate Trigger
  const downloadBtn = document.getElementById('pass-download-cert-btn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      downloadBtn.innerHTML = `⏳ GENERATING PDF COMPLIANCE CERTIFICATE...`;
      setTimeout(() => {
        alert(`Downloaded Official Digital Product Passport Certificate!\n\nProduct: ${prod.name}\nWeaver: ${prod.weaver.name}\nGI Tag: ${prod.certifications.giTagNumber}\nBlockchain Registry: Polygon Hash ${prod.blockchainHash.substring(0, 16)}...`);
        downloadBtn.innerHTML = `<i class="w-4 h-4 mr-2" data-lucide="download"></i> Download Verified Certificate`;
        if (typeof lucide !== 'undefined') lucide.createIcons();
      }, 1500);
    });
  }

  // Hook up bio detail page button
  document.getElementById('pass-view-weaver-bio-btn').addEventListener('click', () => {
    LoomLinkStorage.setSelectedWeaverId(prod.weaver.id);
    window.location.href = "weaver.html";
  });
}


// --- 8. WEAVER PROFILE ---
function initWeaverController() {
  const selectedWeaverId = LoomLinkStorage.getSelectedWeaverId();
  const weaver = LoomLinkStorage.getWeaverById(selectedWeaverId);
  const products = LoomLinkStorage.getProducts();

  // Dynamic Weaver details mapping
  document.getElementById('weav-name').innerText = weaver.name;
  document.getElementById('weav-photo').src = weaver.photo;
  document.getElementById('weav-photo').alt = weaver.name;
  document.getElementById('weav-location').innerText = `${weaver.village}, ${weaver.state}`;
  document.getElementById('weav-experience').innerText = `${weaver.experience} Years`;
  document.getElementById('weav-rating').innerText = `★ ${weaver.rating}`;
  document.getElementById('weav-bio').innerText = weaver.bio;

  // Map other masterpieces woven by this weaver
  const weaverProductsGrid = document.getElementById('weaver-products-grid');
  if (weaverProductsGrid) {
    weaverProductsGrid.innerHTML = '';
    const weaverProducts = products.filter(p => p.weaver.id === weaver.id);
    
    weaverProducts.forEach(prod => {
      const pCard = document.createElement('div');
      pCard.className = "bg-cream/40 rounded-2xl p-3 border border-stone-100 hover-card flex space-x-3 items-center";
      pCard.innerHTML = `
        <img src="${prod.image}" alt="${prod.name}" class="w-16 h-16 rounded-xl object-cover">
        <div class="flex-1 min-w-0">
          <h4 class="font-bold text-sm text-[#1E3A5F] truncate">${prod.name}</h4>
          <p class="text-[11px] text-stone-500">${prod.weaveType}</p>
          <button onclick="viewProduct('${prod.id}')" class="text-[11px] font-semibold text-[#E67E22] hover:underline mt-0.5 flex items-center">
            View Passport <span class="ml-0.5">→</span>
          </button>
        </div>
      `;
      weaverProductsGrid.appendChild(pCard);
    });
  }
}


// --- 9. REGISTER PRODUCT ---
function initRegisterController() {
  const form = document.getElementById('register-craft-form');
  const dialog = document.getElementById('register-success-dialog');
  const dialogOverlay = document.getElementById('register-success-overlay');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = {
        name: document.getElementById('reg-name').value,
        weaveType: document.getElementById('reg-weave').value,
        material: document.getElementById('reg-material').value,
        region: document.getElementById('reg-region').value,
        weaverName: document.getElementById('reg-weaver-name').value,
        weaverAge: document.getElementById('reg-weaver-age').value,
        village: document.getElementById('reg-village').value,
        weaverExperience: document.getElementById('reg-weaver-experience').value,
        timeTaken: document.getElementById('reg-time-taken').value,
        sustainabilityScore: document.getElementById('reg-sustainability-score').value,
        giTagNumber: document.getElementById('reg-gi-number').value,
        story: document.getElementById('reg-story').value,
        weaverBio: document.getElementById('reg-weaver-bio').value
      };

      // Store in DB
      const newProduct = LoomLinkStorage.registerProduct(formData);
      
      // Update dialog contents with generated info
      document.getElementById('dialog-prod-id').innerText = `PASSPORT ID: ${newProduct.id.toUpperCase()}`;
      document.getElementById('dialog-blockchain-hash').innerText = `${newProduct.blockchainHash.substring(0, 24)}...`;
      document.getElementById('dialog-gi-cert').innerText = newProduct.certifications.giTagNumber;

      // Reveal success MD3 dialog
      if (dialog && dialogOverlay) {
        dialog.classList.remove('hidden');
        dialogOverlay.classList.remove('hidden');
      }
    });
  }

  // Close and Redirect to dynamic passport
  const closeBtn = document.getElementById('dialog-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      const products = LoomLinkStorage.getProducts();
      const newestProduct = products[products.length - 1];
      LoomLinkStorage.setSelectedProductId(newestProduct.id);
      window.location.href = "passport.html";
    });
  }
}
