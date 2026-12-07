# Database & Data Models — Timeliners Kolkata

## 1. Current Static Typed Schema (`src/data/studio.ts`)
Currently, studio services, process steps, pricing packages, and contact info are strongly typed in TypeScript:
- `ServiceItem`: `id`, `title`, `tagline`, `description`, `timecode`, `accent`, `highlights[]`
- `ProcessStep`: `step`, `title`, `description`, `duration`
- `PricingPackage`: `name`, `price`, `note?`, `popular?`

## 2. Future Database Schema (If Adding CMS / Inquiry Persistence)
If scaling to PostgreSQL / Supabase in Phase 2:

### `inquiries` Table
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `client_name` | `text` | `NOT NULL` |
| `phone` | `text` | `NOT NULL` |
| `category` | `text` | `NOT NULL` |
| `message` | `text` | `NOT NULL` |
| `status` | `text` | `DEFAULT 'new'` |
| `created_at` | `timestamptz` | `DEFAULT now()` |

### `portfolio_items` Table (for future `/portfolio` population)
| Column | Type | Constraints |
|---|---|---|
| `id` | `uuid` | `PRIMARY KEY DEFAULT gen_random_uuid()` |
| `title` | `text` | `NOT NULL` |
| `category` | `text` | `CHECK (category IN ('weddings','events','reels','films'))` |
| `video_url` | `text` | `NOT NULL` |
| `thumbnail_url` | `text` | `NULLABLE` |
| `sort_order` | `integer` | `DEFAULT 0` |
| `published` | `boolean` | `DEFAULT true` |
