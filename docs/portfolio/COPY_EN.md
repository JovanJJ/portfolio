# Tekstovi za portfolio na engleskom

Ovo je podrazumevani javni sadržaj. Preuzmi podatke iz JSON bloka u tipizovan modul ili lokalni JSON fajl. U interfejsu nemoj prikazivati ključeve, komentare, prazne stavke ili naziv izvornog dokumenta. [Tehnička specifikacija](TECHNICAL_SPEC.md) dodaje oznake tehnologija, adrese i slike prema `id` vrednostima.

## Uvod uz portret

**Jovan Jovanović**  
Full-stack web developer · 2+ years in web development · Serbia

I build web applications using the MERN and LAMP stacks, with experience in Next.js, WordPress, and custom CMS solutions. I develop custom wordpress themes, plugins and have hands-on experience maintaining websites and managing online stores, from adding products to organizing images, descriptions, pricing, and variations in WooCommerce and custom CMS platforms. I leverage modern AI tools to accelerate development, streamline repetitive tasks, and solve technical challenges efficiently.

**View projects** vodi na `#projects`. **See how I manage a store** vodi na `#store-maintenance`. Gornji prikaz je primer istog uvoda, na stranici ga prikaži samo jednom.

## Sadržaj spreman za implementaciju

```json
{
  "lang": "en",
  "meta": {
    "title": "Jovan Jovanović | Full-stack developer & WooCommerce support",
    "description": "Full-stack web developer in Serbia. I build React and Next.js apps and maintain WooCommerce stores, from custom themes to product data and checkout."
  },
  "nav": {
    "skip": "Skip to content",
    "home": "Back to top",
    "work": "Projects",
    "store": "Store maintenance",
    "skills": "Skills",
    "contact": "Contact",
    "dark": "Use dark theme",
    "light": "Use light theme"
  },
  "hero": {
    "name": "Jovan Jovanović",
    "role": "Full-stack web developer",
    "experience": "2+ years in web development",
    "location": "Serbia",
    "intro": "I build web applications using the MERN and LAMP stacks, with experience in Next.js, WordPress, and custom CMS solutions as well as bulding saas solutions. I develop custom wordpress themes, plugins and have hands-on experience maintaining websites and managing online stores, from adding products to organizing images, descriptions, pricing, and variations in WooCommerce and custom CMS platforms. I leverage modern AI tools to accelerate development, streamline repetitive tasks, and solve technical challenges efficiently.",
    "primary": "View projects",
    "secondary": "See how I manage a store"
  },
  "work": {
    "title": "Selected projects",
    "details": "Project details",
    "requestDemo": "Request a demo",
    "requestDemoNote": "You’ll receive a link, username, and password to try the app.",
    "gallery": {
      "close": "Close demo",
      "previous": "Previous screenshot",
      "next": "Next screenshot",
      "zoomIn": "Zoom in",
      "zoomOut": "Fit to window",
      "desktop": "Desktop",
      "mobile": "Mobile",
      "homepage": {
        "title": "Homepage",
        "alt": "Overview of field visits and PDF reports for customers"
      },
      "schedule": {
        "title": "Schedule",
        "alt": "Scheduled visit with the service location and equipment list"
      },
      "review": {
        "title": "Office review",
        "alt": "Office view of equipment checks and follow-up actions"
      },
      "visit": {
        "title": "Field visit",
        "alt": "Technician’s form for recording work and findings for the customer"
      },
      "report": {
        "title": "Service report",
        "alt": "Summary of equipment inspections, results and next steps"
      }
    },
    "live": "View demo",
    "link": "Link",
    "source": "View code",
    "learning": "What I practiced",
    "moravaGallery": {
      "close": "Close demo",
      "previous": "Previous screenshot",
      "next": "Next screenshot",
      "zoomIn": "Zoom in",
      "zoomOut": "Fit to window",
      "desktop": "Desktop",
      "mobile": "Mobile",
      "homepage": {
        "title": "Homepage",
        "alt": "Overview of field visits and PDF reports for customers"
      },
      "schedule": {
        "title": "Schedule",
        "alt": "Scheduled visit with the service location and equipment list"
      },
      "review": {
        "title": "Office review",
        "alt": "Office view of equipment checks and follow-up actions"
      },
      "visit": {
        "title": "Field visit",
        "alt": "Technician’s form for recording work and findings for the customer"
      },
      "report": {
        "title": "Service report",
        "alt": "Summary of equipment inspections, results and next steps"
      }
    }
  },
  "projects": [
    {
      "id": "hvac-saas",
      "title": "HVAC SaaS",
      "subtitle": "Field service software for HVAC teams",
      "type": "SaaS project in development",
      "summary": "I’m building a web app that connects the office with technicians in the field. A team can organize service visits, record work on site, and review a report for each job.",
      "details": [
        "The office keeps customer records, service locations, and equipment together.",
        "Technicians can open the day’s visits on a phone and save notes offline until they reconnect.",
        "I use separate workspaces to keep each service company’s records together."
      ],
      "learning": ""
    },
    {
      "id": "velika-morava",
      "title": "Morava Online",
      "subtitle": "A custom WooCommerce store for fishing apparel",
      "type": "E-commerce project",
      "summary": "I built a custom WordPress theme for a fishing apparel store. I manage the catalog in WooCommerce, write product descriptions, and prepare AI-assisted artwork and product photos for each shirt color.",
      "details": [
        "I reuse the same print artwork across colors and check its size and placement on each shirt.",
        "I organize sizes, colors, SKUs, and images so customers can see the right product before ordering.",
        "I built a custom WordPress plugin that lets fishing clubs submit quote requests."
      ],
      "learning": ""
    },
    {
      "id": "local-restaurant",
      "title": "Local Restaurant",
      "subtitle": "Modern multi-language restaurant website",
      "type": "Personal project",
      "summary": "I built a bilingual restaurant website where guests can browse the menu and find restaurant information on a phone or desktop.",
      "details": [
        "I used PostgreSQL for menu data, Tailwind CSS for responsive layouts, and Framer Motion for subtle transitions."
      ],
      "learning": "Building reusable Next.js pages and keeping the menu easy to navigate in both languages."
    },
    {
      "id": "single-product",
      "title": "Single Product Website",
      "subtitle": "A single-product store with Stripe checkout",
      "type": "Personal project",
      "summary": "I built a one-product store to learn how Stripe payments work. I connected checkout to the order record in PostgreSQL and used webhooks to update payment status.",
      "details": [
        "I used Next.js Server Actions and REST endpoints to connect checkout, payment updates, and order management."
      ],
      "learning": "Connecting payment events to order data instead of relying on the browser’s success page."
    },
    {
      "id": "soundproof-creations",
      "title": "Soundproof Creations",
      "subtitle": "Acoustic curtains and panels",
      "type": "Personal project",
      "summary": "I built an acoustic products catalog with a custom CMS for managing products and blog posts. I used the project to learn CMS logic and practice Tailwind CSS.",
      "details": [
        "The site uses PostgreSQL, Next.js Server Actions, and REST endpoints, with paginated listings and readable page URLs."
      ],
      "learning": "Designing a content model that works for both the public catalog and the admin panel."
    },
    {
      "id": "monitor-invoice",
      "title": "Monitor Invoice",
      "subtitle": "Project tracking and invoicing for freelancers",
      "type": "Personal learning project",
      "summary": "I built a full-stack app that turns tracked time into invoices. Freelancers can sign in with Google, manage projects, run a timer, and send PDF invoices through Gmail.",
      "details": [
        "I built the timer and project views in React, connected sign-in through NextAuth, and used MongoDB to store project and billing data.",
        "I used Next.js Server Actions and REST endpoints to connect the interface to the billing workflow."
      ],
      "learning": "Following one time entry from a React component through the backend and database to a PDF invoice."
    }
  ],
  "catalog": {
    "title": "One print, multiple product variants",
    "intro": "Pick a color and size to see how a product photo and SKU stay in sync.",
    "notice": "Interactive sample using demo SKUs and sizes.",
    "item": "Štuka fishing T-shirt",
    "color": "Color",
    "size": "Size",
    "sku": "SKU",
    "view": "Photo",
    "front": "Front",
    "back": "Back",
    "colors": {
      "white": "White",
      "black": "Black",
      "olive": "Olive"
    },
    "tasks": [
      {
        "title": "Prepare the listing",
        "body": "Write a clear title and description, assign the category, and match each size and color to a unique SKU."
      },
      {
        "title": "Check the images",
        "body": "Match each photo to the right color. Keep the print consistent across all variants and export the images as 1086 × 1448 px WebP files."
      },
      {
        "title": "Test the order",
        "body": "Check the selected size, color, price, and quantity in the cart, then test checkout on a phone."
      }
    ]
  },
  "skills": {
    "title": "Skills & Technologies",
    "groups": [
      {
        "title": "Frontend Development",
        "technologies": "React · Next.js · JavaScript · TypeScript · HTML5 · CSS3 · Tailwind CSS"
      },
      {
        "title": "Backend & API Development",
        "technologies": "Node.js · Express.js · PHP · REST APIs · Next.js Server Actions · Authentication · Stripe Integration · Webhooks"
      },
      {
        "title": "Databases & Infrastructure",
        "technologies": "PostgreSQL · MongoDB · MySQL · Supabase · Linux · Apache · Docker"
      },
      {
        "title": "WordPress & E-commerce",
        "technologies": "WordPress · WooCommerce · Custom CMS · Custom Theme Development",
        "description": "Hands-on experience managing product catalogs, uploading products, preparing images, writing descriptions, configuring variations and SKUs, and testing cart and checkout functionality."
      },
      {
        "title": "Development Tools & AI",
        "technologies": "Git · GitHub · VS Code · AI-Assisted Development",
        "description": "I use modern AI tools to accelerate development, assist with debugging, automate repetitive tasks, and create consistent product visuals for online stores."
      }
    ],
    "languagesTitle": "Languages",
    "languages": [
      {
        "name": "Serbian",
        "level": "Native"
      },
      {
        "name": "English",
        "level": "Upper-intermediate"
      }
    ]
  },
  "contact": {
    "title": "Let’s talk",
    "intro": "Need help building a web app or keeping an online store up to date? Tell me what you’re working on.",
    "name": "Name",
    "email": "Email",
    "message": "Message",
    "submit": "Send message",
    "pending": "Sending…",
    "success": "Thanks. Your message was sent.",
    "invalidName": "Enter your name using 1 to 80 characters.",
    "invalidEmail": "Enter a valid email address.",
    "invalidMessage": "Write between 10 and 3,000 characters.",
    "limit": "Too many attempts. Please try again later.",
    "failure": "I couldn’t receive your message. Please try again later.",
    "unavailable": "The contact form is temporarily unavailable.",
    "direct": "Email me",
    "copyEmail": "Copy email",
    "copiedEmail": "Copied",
    "copyEmailAgain": "Copy again",
    "copyEmailError": "Could not copy email",
    "other": "Other ways to reach me"
  },
  "footer": {
    "top": "Back to top"
  }
}
```

## Uredničke napomene

- Uvek prikaži naslov, podnaslov, vrstu projekta, sažetak i ključne tehnologije. Rečenicu o učenju prikaži uz ostale detalje samo kada postoji.
- HVAC SaaS je radni naziv. Velika Morava Online je tačan naziv prodavnice. Single Product Website ostaje pod nazivom iz priloga dok vlasnik ne potvrdi drugu javnu oznaku.
- Kada se nađe potvrđeni link, za javni demo koristi `View demo`. Za zasebni repozitorijum koristi `View code`. Profil nije zamena za link do konkretnog repozitorijuma.
- Za dostupnost, plate, godine rada sa svakim alatom i poslovne rezultate nema dodatnih javnih tvrdnji. Opis engleskog je procena vlasnika, bez tvrdnje o sertifikatu.
