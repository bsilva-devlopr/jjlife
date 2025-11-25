-- Create test user data
-- Note: The actual user authentication is handled by Supabase Auth
-- This script creates profile data for a test user that you can create manually

-- Test user credentials (create manually in Supabase Auth):
-- Email: teste@cijj.com.br
-- Password: teste123

-- Insert test user profile (this will be created automatically by the trigger when user signs up)
-- But we can prepare the data structure

-- Test admin user credentials (create manually in Supabase Auth):
-- Email: admin@cijj.com.br  
-- Password: admin123

-- The profiles will be created automatically by the trigger when users sign up
-- But we can insert admin permissions after user creation

-- Instructions:
-- 1. Go to your Supabase dashboard
-- 2. Navigate to Authentication > Users
-- 3. Create users with the emails above
-- 4. After creation, run the following to make admin@cijj.com.br an admin:

-- UPDATE public.profiles 
-- SET is_admin = true 
-- WHERE email = 'admin@cijj.com.br';
