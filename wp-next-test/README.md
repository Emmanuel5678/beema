I understand now! You want the complete README.md file in one block to copy and paste. Here it is:

---

````markdown
# WordPress Headless CMS with Next.js

## Project Overview

This project demonstrates a headless WordPress setup with Next.js, featuring GraphQL post fetching, external API integration, WordPress REST API consumption, and custom endpoint implementation. Built for the Bema Hub Software Developer Skill Test.

## Live Preview

- Next.js App: http://localhost:3000
- WordPress Admin: http://wp-headless-test.local/wp-admin
- GraphQL Endpoint: http://wp-headless-test.local/graphql
- REST API Base: http://wp-headless-test.local/wp-json

## Technologies Used

- **Frontend**: Next.js 16.2.0 (React 18)
- **Styling**: Tailwind CSS
- **CMS**: WordPress 6.9.4 with WPGraphQL and Easy Digital Downloads
- **API Layer**: Native Fetch API, GraphQL
- **Development**: Local by Flywheel

---

## Setup Instructions

### Prerequisites

- Node.js 18+ (Node 22+ recommended)
- Local by Flywheel (or Bitnami for Windows)
- WordPress with WPGraphQL and EDD plugins
- Git (optional)

### 1. WordPress Setup

#### Install Local by Flywheel

1. Download and install [Local by Flywheel](https://localwp.com/)
2. Create a new site named `wp-headless-test`
3. WordPress version: 6.9.4 (latest)
4. PHP version: 8.2+
5. Database: MySQL 8.0+

#### Install Required Plugins

1. Go to WordPress Admin → Plugins → Add New
2. Install and activate:
   - **WPGraphQL** - Enables GraphQL API
   - **Easy Digital Downloads** - Provides REST API endpoints

#### Create Sample Posts

1. Posts → Add New
2. Create 3 blog posts with titles:
   - "Getting Started with Headless WordPress"
   - "Understanding GraphQL vs REST API"
   - "Building Modern Websites with Next.js"

#### Add Custom REST Endpoints

Add the following code to your theme's `functions.php` or create a custom plugin:

```php
// Custom REST API endpoints for name reversal
add_action('rest_api_init', function () {
    register_rest_route('custom/v1', '/submit-name', [
        'methods' => 'POST',
        'callback' => function ($request) {
            $name = sanitize_text_field($request->get_param('name'));
            $reversed = strrev($name);
            update_option('custom_name_submission', $reversed);
            return ['message' => 'Saved', 'reversed' => $reversed];
        },
        'permission_callback' => '__return_true',
    ]);

    register_rest_route('custom/v1', '/get-name', [
        'methods' => 'GET',
        'callback' => function () {
            return ['reversed_name' => get_option('custom_name_submission')];
        },
        'permission_callback' => '__return_true',
    ]);
});
```
````

### 2. Next.js Setup

```bash
# Create project
npx create-next-app@latest wp-next-test --tailwind --eslint
cd wp-next-test

# Install dependencies
npm install graphql-request

# Create environment file
echo "NEXT_PUBLIC_WORDPRESS_URL=http://wp-headless-test.local" > .env.local

# Start development server
npm run dev
```

### 3. Verify Installation

- **Next.js**: Visit http://localhost:3000
- **WordPress**: Visit http://wp-headless-test.local
- **GraphQL**: Visit http://wp-headless-test.local/graphql
- **REST API**: Visit http://wp-headless-test.local/wp-json

---

## Project Structure

```
wp-next-test/
├── components/                 # Reusable UI components
│   ├── PostList.js            # Displays blog posts
│   ├── ToggleButton.js        # Toggle between recent/all posts
│   ├── ExchangeRate.js        # NGN to USD exchange rate display
│   ├── CurrencySetting.js     # EDD store currency display
│   └── NameForm.js            # Name reversal form
├── lib/
│   ├── api/                   # All API calls
│   │   ├── graphql.js         # WordPress GraphQL queries
│   │   ├── exchangeRate.js    # External exchange rate API
│   │   ├── wordpressRest.js   # WordPress REST API calls
│   │   └── customApi.js       # Custom WordPress endpoints
│   └── types/                 # Type definitions (JSDoc)
│       ├── posts.js           # Post data structure
│       └── apiResponses.js    # API response types
├── pages/
│   └── index.js               # Main page - composition only
├── exchange-rate.js           # Standalone exchange rate script
├── .env.local                 # Environment variables
├── next.config.js             # Next.js configuration
├── package.json               # Dependencies
└── README.md                  # Documentation
```

---
