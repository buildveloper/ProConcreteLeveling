// ==============================
// Pro Concrete Leveling of Houston
// Complete Business Data
// ==============================

export const COMPANY = {
  name: "Pro Concrete Leveling of Houston",
  shortName: "Pro Concrete Leveling",
  tagline: "Houston's Premier Concrete Leveling Specialists",
  phone: "(832) 494-1234",
  phoneAlt: "(832) 791-4720",
  email: "info@proconcretelevelingofhouston.com",
  address: {
    street: "9961 Boulder Bend Ln",
    city: "Brookshire",
    state: "TX",
    zip: "77423",
    full: "9961 Boulder Bend Ln, Brookshire, TX 77423",
  },
  hours: {
    weekdays: "Mon–Fri: 7:00 AM – 6:00 PM",
    saturday: "Sat: 8:00 AM – 2:00 PM",
    sunday: "Sun: Closed",
  },
  social: {
    facebook: "https://facebook.com/ProConcreteLevelingHouston",
    instagram: "https://instagram.com/proconcretelevelinghouston",
    youtube: "https://youtube.com/@proconcretelevelinghouston",
  },
  founded: 2023,
  founder: "Trey",
  yearsExperience: 15,
  warranty: "10-Year Transferable Warranty",
  rating: 5.0,
  ratingCount: 4,
  ratingSource: "Angi / HomeAdvisor",
  awards: ["Best of Katy Nominee"],
  certifications: [
    "Foam Injection Certified Installer",
    "Fully Insured & Licensed",
    "Made in USA Materials",
  ],
  discounts: ["Military/Veteran Discount", "First Responder Discount"],
  meta: {
    title: "Houston Concrete Leveling | Polyjacking & Raising – Pro Concrete Leveling",
    description:
      "Pro Concrete Leveling of Houston offers professional poly foam concrete lifting and slab leveling for residential and commercial properties. Save thousands by raising sunken driveways, sidewalks, patios, and floors with our proven polyurethane injection system. Free estimates in Houston & surrounding areas!",
  },
};

export const NAVIGATION = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      {
        label: "Residential",
        children: [
          { label: "Driveway", href: "/services/residential/driveway" },
          { label: "Garage", href: "/services/residential/garage" },
          { label: "Sidewalk", href: "/services/residential/sidewalk" },
          { label: "Patio", href: "/services/residential/patio" },
          { label: "Stairs", href: "/services/residential/stairs" },
        ],
      },
      {
        label: "Commercial",
        children: [
          { label: "Floor Leveling", href: "/services/commercial/floor" },
          { label: "Parking Lot", href: "/services/commercial/parking-lot" },
          { label: "Sidewalk", href: "/services/commercial/sidewalk" },
        ],
      },
      { label: "Foundation Repairs", href: "/services/foundation" },
      { label: "DOT / Municipal", href: "/services/municipal" },
      { label: "Concrete Repair", href: "/services/repair" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Service Areas", href: "/service-areas" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const SERVICE_CATEGORIES = [
  {
    id: "residential",
    title: "Residential Concrete Leveling",
    description:
      "Expert concrete leveling solutions for homeowners throughout the Houston area. We restore safety, curb appeal, and property value.",
    slug: "residential",
    icon: "Home",
    services: [
      {
        slug: "driveway",
        title: "Driveway Leveling",
        shortTitle: "Driveway",
        tagline: "Restore Your Driveway's Beauty & Safety",
        description:
          "Houston's expansive clay soils cause driveways to sink and crack over time. Our polyurethane foam injection lifts your sunken driveway slabs back to their original position—without the mess and expense of full replacement.",
        content: [
          "Uneven driveways are more than an eyesore—they're a tripping hazard and can damage your vehicles. Houston's clay soils expand and contract with moisture changes, causing concrete slabs to settle unevenly. Traditional replacement is costly, messy, and takes days.",
          "Pro Concrete Leveling's Quick Level™ system injects high-density polyurethane foam beneath your sunken driveway slabs. The foam expands, filling voids and lifting the concrete back to its proper position. The entire process takes just hours, leaving only dime-sized injection holes that are patched seamlessly.",
          "Our foam is lightweight yet extremely strong. It won't wash away or compact over time like dirt or mudjacking materials. Best of all, you'll save up to 50% compared to tearing out and repouring your driveway.",
        ],
        benefits: [
          "Cost-effective — typically 50% less than replacement",
          "Completed in hours, not days",
          "Minimal disruption to your daily routine",
          "Durable polyurethane foam lasts for years",
          "Dime-sized holes are patched to blend seamlessly",
          "No heavy equipment needed in your yard",
          "Environmentally friendly — 40% recycled foam content",
          "Backed by our 10-year transferable warranty",
        ],
        process: [
          "Free on-site evaluation and quote",
          "Strategic drilling of small injection holes",
          "Precision foam injection to lift the slab",
          "Professional patching of all injection holes",
        ],
        image: "/images/services/driveway-leveling.jpg",
        keywords: "driveway leveling Houston, driveway slab lifting, concrete driveway repair",
      },
      {
        slug: "garage",
        title: "Garage Floor Leveling",
        shortTitle: "Garage",
        tagline: "Level Garage Floors for Safety & Function",
        description:
          "Sunken garage floors create tripping hazards and water pooling issues. Our foam injection system lifts garage slabs quickly with minimal downtime.",
        content: [
          "A sunken garage floor isn't just unsightly—it's a safety hazard and can lead to water pooling that damages your stored items and vehicle tires. Houston's soil conditions are particularly harsh on garage slabs, which are often poured directly on expansive clay.",
          "Our polyurethane foam injection system is ideal for garage floors. We drill small holes through the slab and inject our high-density foam, which lifts the concrete back to level. The foam cures within 24 hours, meaning you can park your car on the repaired surface the next day.",
          "The foam is inert, waterproof, and will not support mold growth—making it perfect for enclosed garage environments. Plus, it's eco-friendly with 40% recycled content.",
        ],
        benefits: [
          "Ready for use within 24 hours",
          "Prevents water pooling inside garage",
          "Eliminates tripping hazards",
          "No need to empty your garage entirely",
          "Eco-friendly polyurethane foam",
          "Cost-effective alternative to replacement",
          "10-year transferable warranty",
        ],
        process: [
          "Inspect and assess the garage floor",
          "Drill small injection holes in strategic locations",
          "Inject polyurethane foam to lift the slab",
          "Patch holes and clean the area",
        ],
        image: "/images/services/garage-leveling.jpg",
        keywords: "garage floor leveling Houston, sunken garage repair, concrete garage lifting",
      },
      {
        slug: "sidewalk",
        title: "Sidewalk Leveling",
        shortTitle: "Sidewalk",
        tagline: "Safe, Level Walkways for Your Home",
        description:
          "Tripping hazards on your property are a liability. We lift and level sunken sidewalk sections to restore safety and curb appeal.",
        content: [
          "Uneven sidewalks are the leading cause of slip-and-fall accidents on residential properties. Whether it's the public sidewalk in front of your home or a walkway leading to your front door, sunken concrete poses a real danger to your family and visitors.",
          "Pro Concrete Leveling uses precision polyurethane foam injection to raise uneven sidewalk slabs back to their original position. The process is quick, non-invasive, and leaves your walkway looking brand new. We match the lifted slab perfectly to adjacent sections for a seamless finish.",
          "In many Houston-area communities, sidewalk repair is the homeowner's responsibility. Our service helps you meet city safety requirements while avoiding costly citations and liability claims.",
        ],
        benefits: [
          "Eliminates trip-and-fall hazards",
          "Restores curb appeal and property value",
          "Quick process — most jobs done in 2-3 hours",
          "Meets ADA compliance standards",
          "Costs a fraction of full replacement",
          "Seamless patching—almost invisible",
          "10-year warranty for peace of mind",
        ],
        process: [
          "Evaluate the sidewalk sections needing repair",
          "Drill injection holes at precise intervals",
          "Inject foam to raise the slab to proper height",
          "Patch and finish all injection points",
        ],
        image: "/images/services/sidewalk-leveling.jpg",
        keywords: "sidewalk leveling Houston, concrete walkway repair, trip hazard removal",
      },
      {
        slug: "patio",
        title: "Patio Leveling",
        shortTitle: "Patio",
        tagline: "Enjoy Your Outdoor Space Again",
        description:
          "Sunken patios are dangerous and diminish your outdoor living experience. We lift and level your patio slabs safely and affordably.",
        content: [
          "Your patio should be a place of relaxation, not a source of worry. When concrete patio slabs settle unevenly, they create tripping hazards, water pooling issues, and an unsightly outdoor space. Houston's freeze-thaw cycles and clay soils accelerate this settling process.",
          "Our foam injection system lifts sunken patio slabs back to their original position without removing a single paver or section of concrete. We work around existing furniture and landscaping, and the entire project is typically completed in a single day.",
          "At about 50% of the cost of replacing your patio, our leveling service is the smart choice for homeowners who want to restore their outdoor living space without breaking the bank.",
        ],
        benefits: [
          "Typically 50% cheaper than replacement",
          "Completed in one day with minimal disruption",
          "Works with existing landscaping and furniture",
          "Eliminates water pooling on patio surface",
          "Restores safe, level surface for entertaining",
          "Durable foam won't settle over time",
          "10-year transferable warranty",
        ],
        process: [
          "Assess the patio area and identify settlement",
          "Drill injection holes in a grid pattern",
          "Lift slabs with precision foam injection",
          "Patch holes and restore the surface",
        ],
        image: "/images/services/patio-leveling.jpg",
        keywords: "patio leveling Houston, concrete patio repair, outdoor slab leveling",
      },
      {
        slug: "stairs",
        title: "Stair Leveling",
        shortTitle: "Stairs",
        tagline: "Safe Steps Start with Level Concrete",
        description:
          "Uneven concrete stairs are extremely dangerous. We lift and level each step to restore safety and code compliance.",
        content: [
          "Uneven concrete steps are one of the most dangerous hazards on any property. A difference of even half an inch can cause a serious fall. Whether it's your front steps, back porch stairs, or garden steps, we can lift individual stair treads back to their proper position.",
          "Using our precision polyurethane foam system, we lift each sunken step individually to match the surrounding stairs perfectly. The process creates a safe, code-compliant staircase with minimal disruption. Injection holes are dime-sized and discreetly patched.",
          "Don't wait for an accident to happen. Uneven stairs are a liability for homeowners and a genuine danger to your family and guests. Our stair leveling service provides a fast, permanent solution.",
        ],
        benefits: [
          "Eliminates dangerous trip hazards immediately",
          "Each step individually leveled to perfection",
          "Quick process — most stair repairs in 2-3 hours",
          "Meets building code safety requirements",
          "Dime-sized repair holes, nearly invisible",
          "Cost-effective alternative to stair replacement",
          "10-year warranty on all work",
        ],
        process: [
          "Inspect each step for settlement and cracks",
          "Drill small injection holes in affected treads",
          "Inject foam to raise each step to proper height",
          "Patch and finish the injection points",
        ],
        image: "/images/services/stairs-leveling.jpg",
        keywords: "concrete stair leveling Houston, step repair, uneven stairs fix",
      },
    ],
  },
  {
    id: "commercial",
    title: "Commercial Concrete Leveling",
    description:
      "Professional-grade concrete leveling solutions for businesses, warehouses, retail centers, and commercial properties throughout Houston.",
    slug: "commercial",
    icon: "Building2",
    services: [
      {
        slug: "floor",
        title: "Commercial Floor Leveling",
        shortTitle: "Floor Leveling",
        tagline: "Safe, Level Floors for Your Business",
        description:
          "Uneven warehouse and commercial floors create safety hazards for forklifts, employees, and equipment. Our heavy-duty foam lifting system restores level surfaces quickly.",
        content: [
          "Uneven warehouse and commercial floors pose serious safety risks. Forklifts can tip, pallet jacks become difficult to maneuver, and employees face constant tripping hazards. In Houston's industrial sectors, soil settlement beneath floor slabs is a common problem that only worsens over time.",
          "Pro Concrete Leveling's commercial-grade polyurethane foam system is designed for the demands of industrial and commercial environments. We inject high-density foam beneath settled floor slabs to lift them back to level. The foam cures rapidly, minimizing business downtime.",
          "Our team begins with a comprehensive site evaluation to determine the extent of settlement and develop a targeted lifting plan. We work around your operations to minimize disruption, and the results are immediate—a safe, level floor that protects your employees and equipment.",
        ],
        benefits: [
          "Eliminates forklift and equipment hazards",
          "Minimal business interruption—often completed after hours",
          "Reduces liability from workplace accidents",
          "Strengthens the soil beneath your floor",
          "Cost-effective vs. full floor replacement",
          "Fast-curing foam, ready in hours",
          "Commercial-grade durability",
        ],
        process: [
          "Comprehensive site evaluation and consultation",
          "Strategic hole placement for optimal lifting",
          "High-density foam injection in stages",
          "Surface patching and cleanup",
        ],
        image: "/images/services/commercial-floor.jpg",
        keywords: "commercial floor leveling Houston, warehouse floor repair, industrial concrete lifting",
      },
      {
        slug: "parking-lot",
        title: "Parking Lot Leveling",
        shortTitle: "Parking Lot",
        tagline: "Eliminate Trip Hazards in Your Parking Lot",
        description:
          "Uneven parking lots are a liability nightmare. We lift and level sunken sections to create a safe, smooth surface for customers and employees.",
        content: [
          "Uneven parking lots are a leading cause of trip-and-fall lawsuits against commercial property owners. Sunken concrete sections, raised slab edges, and uneven curbs create hazards that can result in costly legal claims and increased insurance premiums.",
          "Our parking lot leveling service uses the same proven polyurethane foam technology to lift sunken concrete sections back to their original grade. We can target specific slabs or sections, addressing the worst areas first and working systematically across your lot.",
          "We understand that parking lot closures affect your business. Our team works efficiently to minimize disruption, often completing projects in phases to keep your lot operational throughout the process.",
        ],
        benefits: [
          "Reduces slip-and-fall liability significantly",
          "Improves curb appeal for customers",
          "Targeted repairs—fix only what's needed",
          "Quick turnaround with minimal lot closure",
          "Meets ADA compliance standards",
          "Cost-effective vs. full repaving",
          "Enhances property value and appearance",
        ],
        process: [
          "Site walkthrough to identify all hazards",
          "Strategic lifting plan development",
          "Precision foam injection to level sections",
          "Quality check and cleanup",
        ],
        image: "/images/services/parking-lot.jpg",
        keywords: "parking lot leveling Houston, commercial concrete repair, lot safety",
      },
      {
        slug: "sidewalk",
        title: "Commercial Sidewalk Leveling",
        shortTitle: "Sidewalk",
        tagline: "Protect Your Business from Liability",
        description:
          "Uneven sidewalks around your commercial property create serious liability. We level walkways to ensure safety and ADA compliance.",
        content: [
          "Uneven sidewalks on commercial property are one of the most common causes of trip-and-fall lawsuits. Property owners can be held liable for injuries caused by neglected walkways. Regular maintenance and prompt repair of settled concrete is essential for risk management.",
          "Pro Concrete Leveling's commercial sidewalk service is distinct from municipal work. We serve apartment complexes, retail centers, office parks, and multi-family communities. Our foam injection system lifts sunken slabs quickly and permanently, restoring safe passage for pedestrians.",
          "Every project includes detailed documentation with before-and-after photos showing pre- and post-level measurements. This documentation is valuable for your insurance records and risk management files.",
        ],
        benefits: [
          "Eliminates trip hazards for customers and tenants",
          "Reduces lawsuit risk and insurance costs",
          "ADA compliance assurance",
          "Quick process with minimal disruption",
          "Documented results with photo evidence",
          "Cost-effective for multi-slab projects",
          "10-year warranty on all leveling work",
        ],
        process: [
          "Property walk-through and hazard assessment",
          "Precise measurement and documentation",
          "Foam injection to level each affected slab",
          "Post-leveling documentation and photos",
        ],
        image: "/images/services/commercial-sidewalk.jpg",
        keywords: "commercial sidewalk leveling Houston, ADA sidewalk repair, business walkway safety",
      },
    ],
  },
  {
    id: "foundation",
    title: "Slab Foundation Repairs",
    description:
      "Specialized foundation slab lifting using polyurethane foam injection to stabilize and raise sinking concrete foundations.",
    slug: "foundation",
    icon: "Foundation",
    tagline: "Foundation Slab Lifting You Can Trust",
    content: [
      "Seasonal moisture shifts and improperly compacted fill can cause foundation slabs to settle or crack. When a concrete slab foundation sinks, it affects the entire structure above it—causing wall cracks, sticking doors, and uneven floors.",
      "Pro Concrete Leveling's slab foundation repair uses polyurethane foam to re-compact the soil beneath and lift sections of the sinking slab back to level. Our team diagnoses the root cause—whether from tree roots, soil washout, or poor compaction—and injects foam precisely where it's needed.",
      "Unlike traditional mudjacking, our polyurethane foam is lightweight, reducing stress on the structure while providing superior lifting power. The foam cures quickly, and your home or building is back in service within hours. This service is ideal for both older homes with subsidence issues and newer construction with settlement defects.",
      "With over 15 years of experience in concrete leveling, our team has the expertise to handle even the most challenging foundation slab repairs.",
    ],
    benefits: [
      "Precision lifting—exactly as much as needed",
      "Lightweight foam reduces structural stress",
      "Faster cure time vs. mudjacking",
      "Non-invasive—no excavation required",
      "Strengthens and stabilizes the soil beneath",
      "Solves related issues (cracked walls, stuck doors)",
      "Backed by 10-year warranty",
    ],
    process: [
      "Thorough inspection and diagnosis",
      "Strategic drilling of injection holes",
      "Controlled foam injection to lift the slab",
      "Verification and surface restoration",
    ],
    image: "/images/services/foundation-repair.jpg",
    keywords: "foundation repair Houston, slab lifting Houston, sunken slab leveling",
  },
  {
    id: "municipal",
    title: "DOT / Municipal Concrete Leveling",
    description:
      "Large-scale concrete leveling for city streets, sidewalks, plazas, and public infrastructure projects meeting state DOT standards.",
    slug: "municipal",
    icon: "Landmark",
    tagline: "Infrastructure-Level Concrete Solutions",
    content: [
      "Municipalities and government entities face unique challenges when it comes to concrete infrastructure repair. Sunken road sections, uneven sidewalks, and settled curb ramps create safety hazards and liability concerns for cities and counties.",
      "Pro Concrete Leveling has the equipment and expertise to handle large-scale concrete leveling projects for public entities. Our system meets all state DOT standards and can restore grade and load-bearing capacity without full street closures or lengthy construction projects.",
      "We've serviced parks, campuses, and municipal facilities across the Houston area. Every project includes comprehensive planning, minimal public disruption, and post-leveling restoration to blend repairs seamlessly with existing infrastructure.",
    ],
    benefits: [
      "Meets state DOT standards and specifications",
      "Minimizes public disruption vs. full replacement",
      "Restores load-bearing capacity",
      "Reduces municipality liability",
      "Cost-effective for large-scale projects",
      "Quick restoration of roads and walkways",
      "Environmentally friendly process",
    ],
    process: [
      "Project assessment and planning",
      "Traffic management setup as needed",
      "Precision foam injection for slabs and sections",
      "Surface restoration and quality verification",
    ],
    image: "/images/services/municipal.jpg",
    keywords: "municipal concrete leveling Houston, DOT sidewalk repair, city concrete restoration",
  },
  {
    id: "repair",
    title: "Concrete Repair & Restoration",
    description:
      "Comprehensive concrete repair services including restoration, spalling repair, joint & crack repair, power washing, sealing, and replacement options.",
    slug: "repair",
    icon: "Wrench",
    services: [
      {
        slug: "restoration",
        title: "Concrete Restoration",
        shortTitle: "Restoration",
        tagline: "Bring Old Concrete Back to Life",
        description:
          "Professional concrete restoration using decorative overlays, resurfacing, and repairs to revitalize aged, stained, or damaged concrete surfaces.",
        content: [
          "Over time, Houston's heat and humidity take a toll on concrete surfaces. Stains, surface wear, and general aging can make even well-maintained properties look neglected. Concrete restoration offers a cost-effective alternative to full replacement.",
          "Pro Concrete Leveling offers decorative overlays and resurfacing solutions that can transform old, tired concrete into beautiful, like-new surfaces. We offer stamped overlays, broom finishes, and colored concrete options to match your aesthetic preferences.",
          "Restoration is ideal for patios, driveways, interior slabs, and commercial walkways that have good structural integrity but need cosmetic improvements. We coordinate restoration with any necessary leveling to address both the underlying settlement and the surface appearance.",
        ],
        benefits: [
          "Cost-effective alternative to replacement",
          "Multiple finish options (stamped, colored, broom)",
          "Transforms aged concrete to like-new condition",
          "Complements leveling services for complete repair",
          "Increases property value and curb appeal",
          "Fast turnaround on most projects",
        ],
        process: [],
        image: "/images/services/restoration.jpg",
        keywords: "concrete restoration Houston, concrete resurfacing, decorative overlays",
      },
      {
        slug: "spalling",
        title: "Spalling Repair",
        shortTitle: "Spalling Repair",
        tagline: "Fix Surface Damage Before It Spreads",
        description:
          "Professional spalling repair using patching compounds and grinding techniques to restore concrete surfaces with flaking, chipping, or peeling damage.",
        content: [
          "Spalling—the flaking, chipping, or peeling of concrete surfaces—is a common problem in Houston due to moisture infiltration and freeze-thaw cycles. If left untreated, spalling can worsen, leading to structural damage and unsafe surfaces.",
          "Pro Concrete Leveling offers comprehensive spalling repair services. We clean the affected area, apply professional-grade patching compounds, and finish the surface to match the surrounding concrete. For more extensive damage, we can grind and resurface the entire slab.",
          "Early intervention is key—repairing spalling when it's first noticed prevents the damage from spreading and saves you money in the long run.",
        ],
        benefits: [
          "Prevents damage from spreading",
          "Restores surface integrity and appearance",
          "Professional-grade patching compounds",
          "Matches existing concrete finish",
          "Cost-effective preventive maintenance",
          "Improves safety by eliminating sharp edges",
        ],
        process: [],
        image: "/images/services/spalling.jpg",
        keywords: "spalling repair Houston, concrete surface repair, concrete flaking fix",
      },
      {
        slug: "joint-crack-repair",
        title: "Joint & Crack Repair",
        shortTitle: "Joint & Crack Repair",
        tagline: "Seal Out Moisture and Prevent Erosion",
        description:
          "Professional filling and sealing of concrete saw cuts, joints, and cracks to prevent weed growth, water intrusion, and soil erosion beneath slabs.",
        content: [
          "Joints and cracks in concrete are more than cosmetic issues. They allow water to penetrate beneath the slab, washing away supporting soil and leading to further settlement. Weeds and grass grow through cracks, making the problem worse over time.",
          "Our joint and crack repair service uses professional-grade sealants to fill saw cuts, control joints, and random cracks. We clean each joint thoroughly before applying the sealant to ensure maximum adhesion and longevity.",
          "Proper joint maintenance is one of the most cost-effective ways to extend the life of your concrete. Combined with our leveling services, joint repair helps protect your investment for years to come.",
        ],
        benefits: [
          "Prevents water infiltration and soil erosion",
          "Blocks weed and grass growth in cracks",
          "Extends the life of your concrete",
          "Improves appearance of concrete surfaces",
          "Cost-effective preventive maintenance",
          "Often combined with leveling for complete repair",
        ],
        process: [],
        image: "/images/services/joint-crack.jpg",
        keywords: "concrete joint repair Houston, crack sealing, concrete joint filling",
      },
      {
        slug: "power-washing",
        title: "Power Washing",
        shortTitle: "Power Washing",
        tagline: "Restore Your Concrete's Original Beauty",
        description:
          "Professional concrete power washing removes mold, mildew, dirt, and stains to restore the appearance of your concrete surfaces.",
        content: [
          "Houston's heat and humidity create ideal conditions for mold, mildew, algae, and dirt buildup on concrete surfaces. What was once a beautiful driveway, patio, or walkway can quickly become stained and unattractive.",
          "Pro Concrete Leveling offers professional power washing services that remove years of built-up grime, revealing your concrete's original color and texture. We use commercial-grade equipment and environmentally friendly cleaning solutions.",
          "Many customers combine power washing with sealing or joint sealing for a complete concrete refresh. Power washing is also an essential first step before any restoration or sealing work.",
        ],
        benefits: [
          "Removes mold, mildew, and algae growth",
          "Eliminates rust and oil stains",
          "Restores original concrete color",
          "Enhances curb appeal instantly",
          "Prepares surface for sealing or restoration",
          "Quick, same-day service available",
        ],
        process: [],
        image: "/images/services/power-washing.jpg",
        keywords: "concrete cleaning Houston, concrete power washing, pressure washing concrete",
      },
      {
        slug: "sealing",
        title: "Concrete Sealing & Replacement",
        shortTitle: "Sealing & Replacement",
        tagline: "Protect Your Concrete Investment",
        description:
          "Professional concrete sealing to protect against stains and weathering, plus full replacement services with decorative options when leveling isn't enough.",
        content: [
          "Once your concrete is clean and level, sealing provides long-term protection against stains, moisture penetration, and weathering. A quality sealant extends the life of your concrete and keeps it looking fresh for years.",
          "For cases where concrete is beyond repair, Pro Concrete Leveling also offers full replacement services. We provide tear-out and new concrete installation with a variety of finish options including stamped concrete, colored concrete, and broom finishes.",
          "Our team will help you decide whether leveling, restoration, or full replacement is the best option for your specific situation. We always recommend the most cost-effective solution that delivers lasting results.",
        ],
        benefits: [
          "Protects against stains and moisture damage",
          "Extends concrete life significantly",
          "Enhances color and appearance",
          "Multiple decorative options available",
          "Professional application for lasting results",
          "Honest recommendations on repair vs. replace",
        ],
        process: [],
        image: "/images/services/sealing.jpg",
        keywords: "concrete sealing Houston, concrete replacement, stamped concrete Houston",
      },
    ],
  },
];

export const STATS = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 5.0, suffix: "", label: "Star Rating" },
  { value: 10, suffix: "", label: "Year Warranty" },
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Free Quote",
    description:
      "Contact us for a free, no-obligation estimate. We'll visit your property, assess the concrete, and provide a clear, upfront quote.",
    icon: "ClipboardCheck",
  },
  {
    step: 2,
    title: "Drill",
    description:
      "We drill small, dime-sized holes in strategic locations on the affected concrete slab. The holes are precisely placed for optimal lifting.",
    icon: "Drill",
  },
  {
    step: 3,
    title: "Pump",
    description:
      "High-density polyurethane foam is injected through the holes. The foam expands, filling voids beneath the slab and lifting it back to position.",
    icon: "ArrowUpCircle",
  },
  {
    step: 4,
    title: "Patch",
    description:
      "The small injection holes are patched with a matching concrete blend. The surface is finished to blend seamlessly with the surrounding area.",
    icon: "CheckCircle2",
  },
];

export const TESTIMONIALS = [
  {
    name: "Jason S.",
    date: "October 2023",
    rating: 5,
    text: "Great work – no complaints. The crew was very professional and delivered a great result. My driveway looks fantastic now—better than it has in years.",
    service: "Driveway Leveling",
    source: "HomeAdvisor",
  },
  {
    name: "Mary H.",
    date: "September 2023",
    rating: 5,
    text: "They were friendly, professional, problem solving and timely. The team took the time to explain everything and made sure I was completely satisfied with the work.",
    service: "Concrete Leveling",
    source: "HomeAdvisor",
    amount: "$745",
  },
  {
    name: "Darah L.",
    date: "January 2023",
    rating: 5,
    text: "Pro Concrete Leveling is one of the most reliable concrete leveling companies out there. They are family owned, very efficient, and professional. Highly recommend their services!",
    service: "Concrete Leveling",
    source: "HomeAdvisor",
  },
  {
    name: "Trung N.",
    date: "June 2021",
    rating: 5,
    text: "Mr. Trey explained every detail of the process. He was honest and transparent. I have a nice smooth driveway now! 10 star rating!!",
    service: "Driveway Leveling",
    source: "HomeAdvisor",
  },
  {
    name: "Tyrone & The Crew",
    date: "2024",
    rating: 5,
    text: "Tyrone & The crew did an awesome job leveling my driveway and making it look new. The work was done in less than 3 hours from start to finish. Unbelievable!",
    service: "Driveway Leveling",
    source: "Website",
  },
  {
    name: "Sarah M.",
    date: "2024",
    rating: 5,
    text: "Our patio was sinking badly and we were quoted thousands for replacement. Pro Concrete Leveling fixed it in one day for half the cost. The results are incredible!",
    service: "Patio Leveling",
    source: "Website",
  },
  {
    name: "Robert K.",
    date: "2023",
    rating: 5,
    text: "Had our commercial sidewalk leveled after a customer tripped. The team was professional, quick, and the results are perfect. Worth every penny to avoid liability.",
    service: "Commercial Sidewalk",
    source: "Website",
  },
  {
    name: "Linda T.",
    date: "2024",
    rating: 5,
    text: "Trey and his team are true professionals. They came out, gave us a fair quote, and fixed our garage floor in one afternoon. You can't even tell where the holes were. Amazing work!",
    service: "Garage Floor Leveling",
    source: "Website",
  },
];

export const FAQ_CATEGORIES = [
  {
    id: "general",
    title: "General Questions",
    faqs: [
      {
        question: "What is concrete leveling?",
        answer:
          "Concrete leveling (also called concrete lifting or polyjacking) is a process where high-density polyurethane foam is injected beneath sunken concrete slabs. The foam expands, filling voids and lifting the concrete back to its original position. It's a cost-effective alternative to tearing out and replacing damaged concrete.",
      },
      {
        question: "How is polyjacking different from mudjacking?",
        answer:
          "Polyjacking uses lightweight polyurethane foam instead of heavy mud (a mixture of soil, cement, and water). Polyurethane foam is lighter (putting less stress on the soil beneath), cures in minutes instead of days, is waterproof and won't wash away, expands more precisely, and typically lasts longer than mudjacking.",
      },
      {
        question: "How much does concrete leveling cost?",
        answer:
          "Costs vary depending on the size of the area, the extent of settlement, and access conditions. However, concrete leveling typically costs about 50% less than full concrete replacement. Most projects are quoted after a free on-site evaluation. One of our recent customers paid $745 for a driveway slab project.",
      },
      {
        question: "How long does the process take?",
        answer:
          "Most residential concrete leveling projects are completed in 2-4 hours. The foam cures within minutes, and the area can be walked on immediately. For garage floors, we recommend waiting 24 hours before parking vehicles. Larger commercial projects may take longer but are often completed in a single day.",
      },
      {
        question: "Is the foam environmentally friendly?",
        answer:
          "Yes! Our polyurethane foam contains 40% recycled content. The foam is inert, waterproof, and will not leach chemicals into the surrounding soil. It's an environmentally responsible choice for concrete repair.",
      },
      {
        question: "Do you offer free estimates?",
        answer:
          "Yes! We offer free, no-obligation estimates for all projects. Contact us by phone at (832) 494-1234 or through our website to schedule your free evaluation.",
      },
    ],
  },
  {
    id: "warranty",
    title: "Warranty & Guarantees",
    faqs: [
      {
        question: "What warranty do you offer?",
        answer:
          "We offer a 10-year transferable warranty on all our concrete leveling work. In the unlikely event you ever have an issue with the concrete, we come back at no charge to re-level it.",
      },
      {
        question: "What does the warranty cover?",
        answer:
          "The warranty covers the original elevation of the slab that we leveled. If the concrete settles again due to the conditions we addressed, we'll re-level it at no charge. The warranty does not cover new movement caused by factors unrelated to the original repair (e.g., new construction nearby, major excavation, etc.).",
      },
      {
        question: "Is the warranty transferable?",
        answer:
          "Yes! Our 10-year warranty is fully transferable to new homeowners. This adds significant value when selling your property, as the buyer knows the concrete repair is still covered.",
      },
    ],
  },
  {
    id: "technical",
    title: "Technical Questions",
    faqs: [
      {
        question: "What types of concrete can you level?",
        answer:
          "We can level nearly any concrete surface including driveways, sidewalks, patios, garage floors, warehouse floors, parking lots, steps, curbs, and foundation slabs. If it's concrete and it's settled, we can likely lift it.",
      },
      {
        question: "Will the injection holes be visible?",
        answer:
          "The injection holes are dime-sized (about 5/8 inch in diameter). After we complete the lifting, we patch each hole with a concrete blend that matches your existing surface. In most cases, the patches are nearly invisible once finished.",
      },
      {
        question: "How long does the foam last?",
        answer:
          "Polyurethane foam is extremely durable and will not compact, wash away, or degrade over time. Unlike soil or mudjacking materials, the foam remains stable indefinitely. We confidently back our work with a 10-year warranty.",
      },
      {
        question: "Can you level concrete in cold weather?",
        answer:
          "Our polyurethane foam system works in a wide range of temperatures. While extreme cold can affect cure times, we have solutions to handle Houston's varied weather conditions and can typically work year-round.",
      },
      {
        question: "Will leveling fix cracks in my concrete?",
        answer:
          "Leveling addresses the underlying settlement issue by lifting the slab back to position. While this can close some cracks, existing cracks may still be visible. We offer crack repair services to seal and finish these cracks for a complete repair.",
      },
    ],
  },
  {
    id: "service-area",
    title: "Service Area Questions",
    faqs: [
      {
        question: "What areas do you serve?",
        answer:
          "We serve the entire Houston metropolitan area and surrounding communities including Katy, Spring, The Woodlands, Tomball, Cypress, Conroe, Magnolia, Prairie View, Brookshire, Sealy, Rosenberg, Sugar Land, Wharton, Needville, and Bay City. Contact us if you're not sure if we cover your area!",
      },
      {
        question: "Do you serve commercial properties?",
        answer:
          "Absolutely! We serve both residential and commercial clients. Our commercial services include warehouse floors, parking lots, commercial sidewalks, retail centers, apartment complexes, and municipal projects.",
      },
    ],
  },
];

export const SERVICE_AREAS = [
  { name: "Houston", slug: "houston" },
  { name: "Katy", slug: "katy" },
  { name: "Spring", slug: "spring" },
  { name: "The Woodlands", slug: "the-woodlands" },
  { name: "Tomball", slug: "tomball" },
  { name: "Cypress", slug: "cypress" },
  { name: "Conroe", slug: "conroe" },
  { name: "Magnolia", slug: "magnolia" },
  { name: "Prairie View", slug: "prairie-view" },
  { name: "Brookshire", slug: "brookshire" },
  { name: "Sealy", slug: "sealy" },
  { name: "Rosenberg", slug: "rosenberg" },
  { name: "Sugar Land", slug: "sugar-land" },
  { name: "Wharton", slug: "wharton" },
  { name: "Needville", slug: "needville" },
  { name: "Bay City", slug: "bay-city" },
];

export const BLOG_POSTS = [
  {
    slug: "polyjacking-vs-mudjacking",
    title: "Polyjacking vs Mudjacking: Which Method is Right for Your Houston Home?",
    excerpt:
      "Learn the key differences between polyurethane foam injection and traditional mudjacking for concrete leveling in Houston.",
    content: `When your concrete starts sinking, you have two main options for repair: polyjacking (polyurethane foam injection) and mudjacking (slurry grout injection). Understanding the differences is crucial for making the right choice for your Houston property.

## What is Mudjacking?

Mudjacking, also called slab jacking, involves pumping a slurry mixture of soil, cement, and water beneath the sunken concrete. The mixture fills voids and lifts the slab. While this method has been around for decades, it has several drawbacks.

## What is Polyjacking?

Polyjacking uses high-density polyurethane foam that's injected as a liquid and expands rapidly, filling voids and lifting the concrete. The foam cures within minutes and provides a permanent solution.

## Key Differences

**Weight:** Polyurethane foam weighs approximately 2-4 pounds per cubic foot, while mudjacking slurry weighs 100+ pounds per cubic foot. Heavy mud can cause further soil settlement over time.

**Cure Time:** Mudjacking requires 24-48 hours to cure. Polyurethane foam cures in under 15 minutes and can be walked on immediately.

**Durability:** Polyurethane foam is waterproof and won't wash away. Mudjacking materials can erode over time, especially in Houston's wet climate.

**Precision:** Foam expands precisely, allowing for controlled, incremental lifting. Mudjacking can be less predictable.

**Hole Size:** Polyjacking uses dime-sized holes (5/8 inch). Mudjacking requires 1-2 inch holes.

## The Verdict

For most Houston properties, polyjacking is the superior choice. It's faster, more precise, longer-lasting, and less invasive. Pro Concrete Leveling uses only polyurethane foam technology for all our leveling work.`,
    date: "March 15, 2024",
    author: "Pro Concrete Leveling Team",
    image: "/images/blog/polyjacking-vs-mudjacking.jpg",
    tags: ["Polyjacking", "Mudjacking", "Concrete Leveling", "Methods"],
  },
  {
    slug: "concrete-leveling-warranties",
    title: "Understanding Concrete Leveling Warranties: What to Look For",
    excerpt:
      "Not all concrete leveling warranties are created equal. Here's what you need to know before hiring a concrete leveling company.",
    content: `When investing in concrete leveling, the warranty is just as important as the work itself. A strong warranty protects your investment and demonstrates the company's confidence in their work.

## What to Look For in a Warranty

**Length of Coverage:** Industry-standard warranties range from 2-10 years. Pro Concrete Leveling offers a 10-year transferable warranty—one of the best in the industry.

**Transferability:** Can the warranty be transferred to a new owner if you sell your home? A transferable warranty adds value to your property.

**What's Covered:** Does the warranty cover re-leveling if the concrete settles again? Some warranties only cover workmanship, not the actual concrete elevation.

**Exclusions:** Understand what's not covered. Most warranties exclude new settlement caused by factors unrelated to the original repair.

## Why Our 10-Year Warranty Matters

Pro Concrete Leveling stands behind every project with a 10-year transferable warranty. If your concrete ever settles again due to the conditions we addressed, we'll come back at no charge to re-level it.

Our confidence comes from using the highest quality polyurethane foam and proven injection techniques. We're family-owned and committed to building lasting relationships with our customers through quality work and exceptional service.`,
    date: "March 10, 2024",
    author: "Pro Concrete Leveling Team",
    image: "/images/blog/warranties.jpg",
    tags: ["Warranty", "Trust", "Quality", "Peace of Mind"],
  },
  {
    slug: "avoiding-concrete-scams",
    title: "Avoiding Scams: Red Flags When Hiring a Concrete Contractor in Houston",
    excerpt:
      "Protect yourself from contractor scams with these essential tips for hiring a reputable concrete leveling company in Houston.",
    content: `Unfortunately, the concrete repair industry has its share of unscrupulous contractors. Here's how to protect yourself and ensure you hire a trustworthy professional.

## Red Flags to Watch For

**Upfront Payment Demands:** Be wary of contractors who demand full payment upfront. Reputable companies typically require payment upon completion or a reasonable deposit.

**No Written Contract:** Never work with a contractor who won't provide a detailed written contract outlining the scope of work, materials, timeline, and warranty.

**Extremely Low Bids:** If a quote seems too good to be true, it probably is. Low bids often mean subpar materials, inexperienced workers, or hidden fees.

**No Insurance:** Always verify that the contractor carries liability insurance and workers' compensation. You could be held liable for on-site injuries if they don't.

**High-Pressure Sales Tactics:** Legitimate contractors provide honest assessments and quotes without pressure. Beware of "today-only" pricing or demands for immediate decisions.

## How to Choose Wisely

**Check Reviews:** Look for verified reviews on platforms like HomeAdvisor, Angi, and Google. Pro Concrete Leveling maintains a perfect 5.0-star rating on HomeAdvisor.

**Ask About Materials:** Reputable companies use high-quality, proven materials. Ask about the type of foam or grout they use and why.

**Get Multiple Quotes:** Compare at least three quotes to understand the market rate for your project.

**Verify the Warranty:** A strong warranty demonstrates confidence in the work. We offer a 10-year transferable warranty on all our leveling projects.

At Pro Concrete Leveling, we believe in transparency, quality, and customer satisfaction above all else. Contact us for an honest assessment of your concrete leveling needs.`,
    date: "March 5, 2024",
    author: "Pro Concrete Leveling Team",
    image: "/images/blog/scams.jpg",
    tags: ["Scams", "Tips", "Contractor", "Houston"],
  },
  {
    slug: "polyurethane-foam-costs",
    title: "Polyurethane Foam Concrete Leveling Costs: What to Expect",
    excerpt:
      "A comprehensive guide to the costs of polyurethane foam concrete leveling and how it compares to concrete replacement.",
    content: `One of the most common questions we hear is, "How much does concrete leveling cost?" While every project is unique, here's what you can expect.

## Cost Comparison: Leveling vs. Replacement

**Concrete Leveling (Polyjacking):** Typically 40-60% of the cost of full replacement. Our customers typically save thousands of dollars by choosing leveling over tear-out and replacement.

**Concrete Replacement:** Full tear-out, disposal, form building, pouring, and finishing—this is significantly more expensive and takes much longer.

## Factors That Affect Cost

**Square Footage:** Larger areas naturally cost more, but the per-square-foot cost often decreases for larger projects.

**Extent of Settlement:** Slabs that have sunk more severely may require more foam and more complex lifting.

**Accessibility:** Easy-to-reach slabs are quicker to service than those behind fences, through narrow gates, or on steep slopes.

**Number of Slabs:** Multi-slab projects benefit from economies of scale.

## Average Costs

While we can't provide a fixed price without assessing your project, here's a reference: one of our recent customers paid $745 for a driveway slab leveling project. Most residential projects range from several hundred to a few thousand dollars—a fraction of what replacement would cost.

## Get Your Free Quote

The best way to understand your costs is to get a free, on-site estimate. Contact Pro Concrete Leveling today at (832) 494-1234 to schedule your evaluation.`,
    date: "February 28, 2024",
    author: "Pro Concrete Leveling Team",
    image: "/images/blog/foam-costs.jpg",
    tags: ["Cost", "Pricing", "Polyurethane Foam", "Savings"],
  },
  {
    slug: "quick-level-process",
    title: "The Quick Level™ Process: How We Fix Sunken Concrete in Hours",
    excerpt:
      "A step-by-step look at our Quick Level™ polyurethane foam injection process and why it's the best solution for sunken concrete.",
    content: `At Pro Concrete Leveling, we've perfected our Quick Level™ process to deliver fast, permanent results for sunken concrete. Here's how it works.

## Step 1: Free Consultation and Assessment

We begin with a thorough on-site evaluation. Our technician inspects the affected concrete, measures the extent of settlement, and identifies the underlying causes. We then provide a clear, upfront quote.

## Step 2: Strategic Drilling

Using specialized equipment, we drill small holes (about 5/8 inch—the size of a dime) at strategic locations across the affected slab. The placement is calculated to ensure even, controlled lifting.

## Step 3: Precision Foam Injection

Our industrial-grade polyurethane foam is injected through each hole. The liquid foam expands rapidly, filling voids beneath the slab and creating upward pressure. We monitor the lift continuously to ensure precise results.

## Step 4: Patching and Finishing

Once the slab is perfectly level, we patch each injection hole with a custom-matched concrete blend. The patches are finished to blend seamlessly with the surrounding surface.

## Why It Works

Our Quick Level™ system uses high-density polyurethane foam that is:
- **Lightweight** – Won't stress the underlying soil
- **Waterproof** – Won't wash away or degrade
- **Strong** – Provides permanent support
- **Precise** – Allows controlled, incremental lifting
- **Fast** – Cures in minutes, not days

## The Result

A safe, level, beautiful concrete surface that will last for years—backed by our 10-year warranty. Most projects are completed in just 2-4 hours.

Contact Pro Concrete Leveling at (832) 494-1234 for your free quote!`,
    date: "December 20, 2023",
    author: "Pro Concrete Leveling Team",
    image: "/images/blog/quick-level.jpg",
    tags: ["Quick Level", "Process", "Polyurethane Foam", "Technology"],
  },
];

export const BEFORE_AFTERS = [
  {
    title: "Driveway Leveling",
    description: "Sunken driveway lifted back to perfect level",
    beforeAlt: "Sunken driveway with visible cracks and uneven surface before leveling",
    afterAlt: "Same driveway after polyurethane foam leveling, now perfectly smooth and level",
  },
  {
    title: "Sidewalk Repair",
    description: "Uneven sidewalk restored for safe passage",
    beforeAlt: "Tripping hazard from uneven sidewalk slabs before repair",
    afterAlt: "Level, safe sidewalk after foam injection leveling",
  },
  {
    title: "Patio Leveling",
    description: "Sinking patio lifted to original height",
    beforeAlt: "Sunken patio with water pooling before leveling",
    afterAlt: "Restored patio surface after concrete leveling",
  },
  {
    title: "Garage Floor",
    description: "Garage floor restored after soil settlement",
    beforeAlt: "Uneven garage floor with visible settlement before repair",
    afterAlt: "Level garage floor after polyurethane foam injection",
  },
  {
    title: "Commercial Sidewalk",
    description: "Business walkway made safe for customers",
    beforeAlt: "Uneven commercial sidewalk creating trip hazard",
    afterAlt: "ADA-compliant sidewalk after professional leveling",
  },
  {
    title: "Foundation Slab",
    description: "Foundation slab stabilized and lifted",
    beforeAlt: "Settled foundation slab before repair",
    afterAlt: "Foundation slab raised to proper elevation",
  },
];

export const CHATBOT_SUGGESTIONS = [
  "How much does concrete leveling cost?",
  "What areas do you serve?",
  "How long does the process take?",
  "Do you offer free estimates?",
  "What warranty do you provide?",
  "Can you fix my driveway?",
];

export const CHATBOT_RESPONSES: Record<string, string> = {
  "how much does concrete leveling cost":
    "Most concrete leveling projects cost 40-60% less than full replacement. For example, one of our recent customers paid $745 for a driveway slab. Every project is unique—contact us for a free, no-obligation quote at (832) 494-1234!",
  "what areas do you serve":
    "We serve the entire Houston metropolitan area including Katy, Spring, The Woodlands, Tomball, Cypress, Conroe, and many more surrounding communities! Give us a call at (832) 494-1234 to see if we cover your area.",
  "how long does the process take":
    "Most residential projects are completed in just 2-4 hours! The foam cures within minutes, and you can walk on the surface immediately. Garage floors require 24 hours before parking vehicles. It's much faster than traditional replacement!",
  "do you offer free estimates":
    "Absolutely! We offer free, no-obligation estimates for all projects. Call us at (832) 494-1234 or fill out our online form to schedule yours today!",
  "what warranty do you provide":
    "We stand behind all our work with a 10-year transferable warranty! If your concrete ever settles again due to the conditions we addressed, we'll re-level it at no charge. It's one of the best warranties in the industry.",
  "can you fix my driveway":
    "Yes! Driveway leveling is one of our most popular services. We use our Quick Level™ polyurethane foam system to lift sunken driveway slabs back to their original position. The process takes just a few hours and costs about 50% less than replacement. Call us at (832) 494-1234 for a free quote!",
};
