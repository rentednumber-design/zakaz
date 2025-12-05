# News Management - Simple Setup Guide

## Quick Start

The news system is now set up with **hardcoded data** - no database required!

### Current News

The system comes with 3 pre-configured news items that you can edit directly.

## How to Edit News

### Option 1: Using the Admin Panel (Recommended)

1. Go to `/admin` in your browser
2. Click the **Новости** (News) tab
3. Edit the news items directly in the form:
   - Change the title
   - Update the description
   - Modify the image URL
4. Click **💾 Сохранить изменения** (Save Changes)
5. A file `newsData.ts` will be downloaded
6. Replace `app/data/newsData.ts` with the downloaded file
7. Restart your dev server (`npm run dev`)

### Option 2: Edit the File Directly

1. Open `app/data/newsData.ts`
2. Edit the news items in the `newsData` array
3. Save the file
4. The changes will appear automatically (hot reload)

## Adding News Images

1. Create a folder `public/news/` if it doesn't exist
2. Place your images there (e.g., `news1.jpg`, `news2.jpg`, `news3.jpg`)
3. Reference them in the news data as `/news/news1.jpg`

### Using Generated Images

I've generated 3 sample images for you. To use them:

1. Copy the generated images from the artifacts folder to `public/news/`:
   - `news_digitalization_*.png` → `public/news/news1.jpg`
   - `news_infrastructure_*.png` → `public/news/news2.jpg`
   - `news_business_support_*.png` → `public/news/news3.jpg`

2. Update the image URLs in `app/data/newsData.ts` to match

## File Structure

```
d:\zakaz\
├── app\
│   ├── components\
│   │   └── NewsCards.tsx          # Displays news on home page
│   └── data\
│       └── newsData.ts             # Edit news here!
├── public\
│   └── news\                       # Place images here
│       ├── news1.jpg
│       ├── news2.jpg
│       └── news3.jpg
└── app\admin\page.tsx              # Admin interface for editing
```

## That's It!

No database setup, no migrations, no storage buckets. Just edit the file and you're done! 🎉
