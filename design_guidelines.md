# Design Guidelines for Custom Watch Leather Belt eCommerce Application

## Design Approach
**System-Based Approach**: Modern eCommerce with clean, minimal aesthetic using TailwindCSS design principles. Focus on product photography, trust-building elements, and seamless checkout flow.

## Core Design Elements

### Typography
- **Headings**: Font weight 700-800 for product titles and hero headlines
- **Body Text**: Font weight 400-500 for descriptions and content
- **Accent Text**: Font weight 600 for CTAs, prices, and labels
- **Hierarchy**: Large hero text, prominent product names, clear pricing, readable review content

### Layout System
**Spacing**: Use Tailwind units of 4, 6, 8, 12, 16, 20 for consistent rhythm (p-4, m-8, gap-6, etc.)
- Hero sections: Generous vertical padding (py-20 to py-32)
- Content sections: Balanced spacing (py-12 to py-16)
- Card components: Internal padding p-6
- Form elements: Consistent gap-4 between fields

### Component Library

**Navigation**
- Clean horizontal nav bar with links: Home | Product | Reviews | Admin | Contact
- Role-based menu items (Admin/Editor access)
- Shopping cart icon with item count badge
- Sticky header on scroll with subtle shadow

**Home Page**
- Hero section with large product image showcasing the leather belt on a watch
- Dynamic events/announcements banner (scrolling or prominent card)
- Product highlights grid (2-3 cards) with key features
- Call-to-action buttons with high contrast

**Product Page**
- Large main product image (hero-style, full-width or 60% viewport)
- Thumbnail gallery below or side (3-5 angle images, clickable)
- Product details card with: title, price (large, bold), description, stock status
- Customization inputs: dropdown for wrist size, color selector with visual swatches
- Dual CTAs: "Add to Cart" (secondary style) + "Buy Now" (primary, prominent)
- Product information tabs or accordion: Description, Specifications, Care Instructions

**Review Page**
- Review submission form: Name input, star rating selector (interactive 5-star), comment textarea
- Review cards grid (newest first): User name, star rating (visual stars), comment, timestamp
- Clean card design with soft shadows and rounded corners

**Admin Dashboard**
- Sidebar navigation with role-appropriate sections
- Dashboard cards showing: Total Orders, Pending Reviews, Current Events, Stock Status
- Data tables for: Orders (with payment status), Reviews (approve/delete actions), Events (edit/delete)
- Product management: Image upload preview, form fields for all product details
- Visual indicators for user roles (Admin vs Editor badges)

**Payment Flow**
- Clean checkout form with Stripe/PayPal integration
- Order summary sidebar showing: product image, quantity, customization, total
- Progress indicator: Cart → Details → Payment → Confirmation
- Success page with order number and details

**UI Patterns**
- Soft shadows (shadow-sm, shadow-md) for cards and elevated elements
- Rounded corners (rounded-lg, rounded-xl) throughout
- Toast notifications (top-right corner) for: login success, review added, payment complete, errors
- Loading states: Skeleton screens for content, spinner for actions
- Form validation with inline error messages

### Visual Design
- **Style**: Clean, minimal, professional eCommerce aesthetic
- **Imagery Focus**: High-quality product photography with multiple angles
- **Trust Elements**: Security badges on payment page, customer review highlights, professional presentation
- **Contrast**: High contrast for CTAs and important actions, softer contrast for secondary elements

### Images
**Required Images**:
1. **Hero Image** (Home): Full-width lifestyle shot of custom leather belt on luxury watch, aspirational setting
2. **Product Main Image**: Clean white/neutral background, belt prominently displayed
3. **Product Gallery** (4-5 images): Multiple angles, detail shots of stitching/buckle, texture close-ups, installation on watch
4. **Event/Announcement Images**: Optional supporting visuals for promotions

### Accessibility & Interaction
- Clear focus states on all interactive elements
- Accessible form labels and error messages
- Keyboard navigation support
- Loading indicators for all async operations
- Success/error feedback for all user actions
- Consistent button states (default, hover, active, disabled)

### Role-Based UI Differences
- **Admin View**: Full dashboard access, all management sections visible
- **Editor View**: Limited dashboard showing only Event management and Product description editing
- **Customer View**: Public-facing pages only (Home, Product, Reviews, Contact)

This design creates a professional, trustworthy eCommerce experience focused on showcasing a premium leather product while providing robust admin capabilities for business management.