# News Management System - Setup Instructions

## Database Setup

Before you can use the news management system, you need to set up the database table and storage bucket in Supabase.

### Step 1: Create the News Table

1. Go to your Supabase Dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `supabase/news_table_migration.sql`
4. Click "Run" to execute the migration

This will create:
- The `news` table with all required fields
- Row Level Security (RLS) policies
- An automatic `updated_at` trigger

### Step 2: Create the Storage Bucket

1. In your Supabase Dashboard, go to **Storage**
2. Click **New bucket**
3. Name it: `news-images`
4. Make it **Public** (check the "Public bucket" option)
5. Click **Create bucket**

### Step 3: Set Storage Policies

After creating the bucket, you need to add policies:

1. Click on the `news-images` bucket
2. Go to **Policies** tab
3. Add the following policies by clicking **New policy**:

**Policy 1: Anyone can view images**
- Policy name: `Anyone can view news images`
- Allowed operation: `SELECT`
- Target roles: `public`
- USING expression: `bucket_id = 'news-images'`

**Policy 2: Admins can upload images**
- Policy name: `Admins can upload news images`
- Allowed operation: `INSERT`
- Target roles: `authenticated`
- WITH CHECK expression:
```sql
bucket_id = 'news-images' AND
EXISTS (
  SELECT 1 FROM public.profiles
  WHERE profiles.id = auth.uid()
  AND profiles.role = 'admin'
)
```

**Policy 3: Admins can delete images**
- Policy name: `Admins can delete news images`
- Allowed operation: `DELETE`
- Target roles: `authenticated`
- USING expression:
```sql
bucket_id = 'news-images' AND
EXISTS (
  SELECT 1 FROM public.profiles
  WHERE profiles.id = auth.uid()
  AND profiles.role = 'admin'
)
```

## Usage

### Admin Panel

1. Navigate to `/admin` in your application
2. Click on the **Новости** (News) tab
3. Click **+ Добавить новость** to create a new news item
4. Fill in:
   - **Заголовок** (Title)
   - **Описание** (Description)
   - **Изображение** (Image) - Upload an image file
5. Click **Создать новость** to save

### Editing News

1. In the News tab, click **Редактировать** on any news card
2. Modify the fields as needed
3. Click **Сохранить изменения**

### Deleting News

1. Click **Удалить** on any news card
2. Confirm the deletion

### Frontend Display

The latest 3 news items will automatically appear on your home page in the `NewsCards` component.

## Troubleshooting

### Images not uploading
- Verify the `news-images` bucket exists and is public
- Check that storage policies are correctly set
- Ensure your admin user has the `admin` role in the profiles table

### News not displaying
- Check browser console for errors
- Verify the `news` table exists in Supabase
- Ensure RLS policies allow public read access

### "Failed to create news" error
- Verify you're logged in as an admin
- Check that all required fields are filled
- Ensure the image was uploaded successfully before saving
