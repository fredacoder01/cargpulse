/**
 * Built-in service catalog for the public site. Used whenever the services
 * collection in the database is empty, so every service link resolves.
 * Services added in the admin take precedence (same shape as the API).
 */

export type CatalogService = {
    _id: string;
    slug: string;
    title: string;
    category: string;
    description: string;
    fullDescription?: string;
    features?: string[];
    image?: string;
    icon?: string;
    pricing?: { basePrice?: number; pricePerKg?: number; pricePerKm?: number };
};

const img = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const SITE_IMAGES = {
    port: img("1578575437130-527eed3abbec"),
    containerShip: img("1605745341112-85968b19335b"),
    portAerial: img("1494412651409-8963ce7935a7"),
    portStack: img("1494412574643-ff11b0a5c1c3"),
    planeLanding: img("1556388158-158ea5ccacbd"),
    planeWing: img("1436491865332-7a61a109cc05"),
    truck: img("1601584115197-04ecc0da31d7"),
    truckRoad: img("1519003722824-194d4455a60c"),
    train: img("1474487548417-781cb71495f3"),
    parcels: img("1580674285054-bed31e145f59"),
    parcelHandoff: img("1566576721346-d4a3b4eaeb55"),
    warehouse: img("1586528116311-ad8dd3c8310d"),
    distribution: img("1553413077-190dd305871c"),
    forklift: img("1587293852726-70cdb56c2866"),
    projectSite: img("1504307651254-35680f356dfd"),
    handshake: img("1521791136064-7986c2920216"),
};

export const SERVICE_CATALOG: CatalogService[] = [
    {
        _id: "catalog-ocean-freight",
        slug: "ocean-freight",
        title: "Ocean Freight",
        category: "ocean-freight",
        description:
            "FCL and LCL programs with carrier allocation, documentation, and port-to-door options on every major trade lane.",
        fullDescription:
            "Ocean remains the backbone of international trade, and we treat it that way. We secure allocation with major carriers and NVOCC partners, plan around cut-offs and transshipment risk, and manage the paperwork that keeps containers moving.\n\nWhether you ship a few pallets consolidated into an LCL box or run a weekly FCL program, you get one coordinator, a clear transit window, and milestone updates from gate-in to final delivery.",
        features: [
            "Full container (FCL) and consolidated (LCL) loads",
            "Carrier allocation on Asia–Europe and trans-Atlantic lanes",
            "Bill of lading, VGM and export filings handled",
            "Port-to-port, port-to-door, and door-to-door options",
            "Demurrage and detention monitoring",
            "Reefer and out-of-gauge equipment on request",
        ],
        image: SITE_IMAGES.containerShip,
    },
    {
        _id: "catalog-air-freight",
        slug: "air-freight",
        title: "Air Freight",
        category: "air-freight",
        description:
            "Express and deferred air cargo for high-value and time-sensitive shipments, with priority handling and customs support.",
        fullDescription:
            "When time matters more than cost, air freight closes the gap. We book capacity on scheduled passenger and freighter networks, choose the service level that fits your deadline, and prepare export documentation before the cargo reaches the airport.\n\nTypical door-to-door transit is one to five days after export clearance, and we keep you updated at every scan from pickup to delivery.",
        features: [
            "Next-flight-out, express, and deferred service levels",
            "Dangerous goods (DG) acceptance checks",
            "Airport-to-airport or door-to-door",
            "Consolidations to lower cost on regular lanes",
            "Charter options for urgent or oversized cargo",
            "Real-time flight and milestone tracking",
        ],
        image: SITE_IMAGES.planeLanding,
    },
    {
        _id: "catalog-road-freight",
        slug: "road-freight",
        title: "Road Freight",
        category: "road-freight",
        description:
            "FTL and LTL trucking across borders with vetted carriers, permits, and milestone visibility.",
        fullDescription:
            "Road freight connects ports, factories and warehouses. Our network of vetted hauliers covers full-truckload (FTL) and part-load (LTL) moves domestically and across borders, with border documentation prepared in advance.\n\nWe plan routes around driver hours, border wait times and delivery slots, so your consignee knows exactly when to expect the truck.",
        features: [
            "Full (FTL) and part loads (LTL)",
            "Cross-border transit documents and T1/TIR",
            "Temperature-controlled and secure trailers",
            "Delivery appointment booking",
            "GPS milestones on every leg",
            "Dedicated fleet options for recurring volume",
        ],
        image: SITE_IMAGES.truck,
    },
    {
        _id: "catalog-rail-freight",
        slug: "rail-freight",
        title: "Rail & Intermodal",
        category: "rail-freight",
        description:
            "Cost-efficient rail and combined sea–rail for heavy, bulk, and recurring volumes with lower emissions.",
        fullDescription:
            "Rail offers a middle ground between the speed of air and the cost of ocean, with a far smaller carbon footprint than road. We combine rail with ocean and trucking to build intermodal routes that suit heavy and recurring cargo.\n\nPredictable schedules make rail ideal for production supply and replenishment programs.",
        features: [
            "Block-train and single-wagon options",
            "Sea–rail and rail–road combinations",
            "Lower CO₂ per tonne-kilometre",
            "Heavy and bulk commodities",
            "Fixed weekly departures on core corridors",
            "Terminal handling and last-mile trucking",
        ],
        image: SITE_IMAGES.train,
    },
    {
        _id: "catalog-customs-brokerage",
        slug: "customs-brokerage",
        title: "Customs Brokerage",
        category: "customs",
        description:
            "Import and export clearance with HS classification, duty calculation, and compliance handled end to end.",
        fullDescription:
            "Customs delays are the most common reason cargo sits still. Our brokerage team reviews commercial invoices, packing lists and certificates before departure, classifies goods correctly, and files declarations so shipments clear on arrival.\n\nWe explain duties and taxes up front, so the importer of record is never surprised.",
        features: [
            "Import and export declarations",
            "HS code classification support",
            "Duty and VAT calculation in advance",
            "Certificates of origin and permits",
            "Bonded warehousing and transit procedures",
            "Audit-ready document archive",
        ],
        image: SITE_IMAGES.portAerial,
    },
    {
        _id: "catalog-warehousing",
        slug: "warehousing",
        title: "Warehousing & Fulfillment",
        category: "warehousing",
        description:
            "Secure storage, cross-docking, and pick-pack fulfillment with inventory accuracy you can rely on.",
        fullDescription:
            "Our partner warehouses near major ports and airports give you flexible space without long leases. Store pallets short or long term, cross-dock inbound containers straight to outbound trucks, or have orders picked, packed and shipped.\n\nInventory levels and movements are reported so your planners always see what is on hand.",
        features: [
            "Short- and long-term pallet storage",
            "Cross-docking and container destuffing",
            "Pick, pack and kitting",
            "Inventory reporting",
            "Bonded and temperature-controlled space",
            "Returns processing",
        ],
        image: SITE_IMAGES.warehouse,
    },
    {
        _id: "catalog-project-cargo",
        slug: "project-cargo",
        title: "Project & Heavy-Lift Cargo",
        category: "heavy-lift",
        description:
            "Planning, permits, and escorts for heavy-lift, out-of-gauge, and multi-leg project shipments.",
        fullDescription:
            "Machinery, plant equipment and oversized structures need more than a booking. We survey routes, engineer lashing and lifting plans, secure permits and escorts, and coordinate breakbulk or specialized vessels.\n\nOne project manager owns the move from factory floor to installation site.",
        features: [
            "Route surveys and feasibility studies",
            "Breakbulk, flat-rack and RoRo options",
            "Lifting and lashing plans",
            "Permits and police escorts",
            "Multi-origin consolidation for plant projects",
            "On-site supervision",
        ],
        image: SITE_IMAGES.projectSite,
    },
    {
        _id: "catalog-insurance",
        slug: "insurance",
        title: "Cargo Insurance",
        category: "insurance",
        description:
            "All-risk marine cargo cover placed through partner underwriters, with claims support when you need it.",
        fullDescription:
            "Carrier liability is limited and rarely covers the full value of your goods. We arrange all-risk marine cargo insurance for single shipments or annual programs, matched to your commodity and route.\n\nIf something goes wrong, our team helps you document the loss and manage the claim.",
        features: [
            "All-risk and named-peril cover",
            "Single-shipment or annual policies",
            "Cover for ocean, air, road and rail",
            "Fast quotes based on value and commodity",
            "Claims documentation support",
            "Warehouse-to-warehouse protection",
        ],
        image: SITE_IMAGES.handshake,
    },
    {
        _id: "catalog-ecommerce",
        slug: "ecommerce",
        title: "E-commerce Logistics",
        category: "ecommerce",
        description:
            "Cross-border B2C and B2B parcel shipping with returns handling and storefront integrations.",
        fullDescription:
            "Selling internationally means shipping many small parcels quickly and handling returns well. We consolidate parcels for cross-border linehaul, clear them at destination, and hand them to local last-mile carriers.\n\nReturns are collected and processed so stock can be resold fast.",
        features: [
            "Cross-border parcel consolidation",
            "Duties paid (DDP) or unpaid (DDU)",
            "Last-mile carrier network",
            "Returns collection and processing",
            "Tracking pages for your customers",
            "Integrations with popular storefronts",
        ],
        image: SITE_IMAGES.parcels,
    },
];

export const findCatalogService = (slug: string) => SERVICE_CATALOG.find((s) => s.slug === slug) ?? null;
