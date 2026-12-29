import pg from 'pg';
const { Client } = pg;

// Never put the connection string in this file: set DATABASE_URL in your shell or local .env.
if (!process.env.DATABASE_URL) throw new Error('Set DATABASE_URL first.');

const client = new Client({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function run() {
  await client.connect();
  console.log("Connected to Supabase.");

  try {
    await client.query(`
      -- Drop existing policies if any
      DROP POLICY IF EXISTS "Anyone can insert review media for pending reviews" ON public.review_media;
      
      -- Grant insert to anon
      GRANT INSERT ON public.review_media TO anon;
      
      -- Allow anon users to insert media if the associated review is pending
      CREATE POLICY "Anyone can insert review media for pending reviews"
        ON public.review_media FOR INSERT
        WITH CHECK (
          EXISTS (
            SELECT 1 FROM public.reviews r
            WHERE r.id = review_media.review_id
              AND r.status = 'pending'
          )
        );
    `);
    console.log("Successfully created RLS policy and granted permissions.");
  } catch(e) {
    console.error("Error executing SQL:", e);
  } finally {
    await client.end();
  }
}

run();
