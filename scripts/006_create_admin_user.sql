-- Insert admin user (replace with your actual user ID after registration)
-- First, you need to register with admin@cijj.com.br, then run this script

-- Check if user exists and get their ID
DO $$
DECLARE
    admin_user_id UUID;
BEGIN
    -- Get the user ID for admin@cijj.com.br from auth.users
    SELECT id INTO admin_user_id 
    FROM auth.users 
    WHERE email = 'admin@cijj.com.br';
    
    -- If user exists, add them to admin_users table
    IF admin_user_id IS NOT NULL THEN
        INSERT INTO public.admin_users (id, role)
        VALUES (admin_user_id, 'admin')
        ON CONFLICT (id) DO UPDATE SET role = 'admin';
        
        RAISE NOTICE 'Admin user created successfully for: admin@cijj.com.br';
    ELSE
        RAISE NOTICE 'User admin@cijj.com.br not found. Please register first at /auth/sign-up';
    END IF;
END $$;

-- Also create a function to easily add admin users
CREATE OR REPLACE FUNCTION add_admin_user(user_email TEXT, user_role TEXT DEFAULT 'moderator')
RETURNS TEXT AS $$
DECLARE
    user_id UUID;
BEGIN
    -- Get user ID by email
    SELECT id INTO user_id FROM auth.users WHERE email = user_email;
    
    IF user_id IS NULL THEN
        RETURN 'User not found: ' || user_email;
    END IF;
    
    -- Insert or update admin user
    INSERT INTO public.admin_users (id, role)
    VALUES (user_id, user_role)
    ON CONFLICT (id) DO UPDATE SET role = user_role;
    
    RETURN 'Admin user added: ' || user_email || ' with role: ' || user_role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permission to authenticated users
GRANT EXECUTE ON FUNCTION add_admin_user(TEXT, TEXT) TO authenticated;
