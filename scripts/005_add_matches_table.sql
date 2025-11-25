-- Create matches table for competitions
CREATE TABLE IF NOT EXISTS matches (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    event_id UUID REFERENCES events(id) ON DELETE CASCADE,
    competitor1_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    competitor2_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    weight_category VARCHAR(50),
    belt_category VARCHAR(20),
    match_type VARCHAR(50) DEFAULT 'eliminatoria', -- eliminatoria, semifinal, final, disputa_terceiro
    result VARCHAR(20) DEFAULT 'pending', -- pending, finished, cancelled
    winner_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    match_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create rankings table
CREATE TABLE IF NOT EXISTS rankings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
    points INTEGER DEFAULT 0,
    wins INTEGER DEFAULT 0,
    losses INTEGER DEFAULT 0,
    belt_category VARCHAR(20),
    weight_category VARCHAR(50),
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE rankings ENABLE ROW LEVEL SECURITY;

-- RLS Policies for matches
CREATE POLICY "Anyone can view matches" ON matches FOR SELECT USING (true);

CREATE POLICY "Only admins can insert matches" ON matches FOR INSERT 
WITH CHECK (
    EXISTS (
        SELECT 1 FROM admin_users 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Only admins can update matches" ON matches FOR UPDATE 
USING (
    EXISTS (
        SELECT 1 FROM admin_users 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Only admins can delete matches" ON matches FOR DELETE 
USING (
    EXISTS (
        SELECT 1 FROM admin_users 
        WHERE user_id = auth.uid()
    )
);

-- RLS Policies for rankings
CREATE POLICY "Anyone can view rankings" ON rankings FOR SELECT USING (true);

CREATE POLICY "Only admins can insert rankings" ON rankings FOR INSERT 
WITH CHECK (
    EXISTS (
        SELECT 1 FROM admin_users 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Only admins can update rankings" ON rankings FOR UPDATE 
USING (
    EXISTS (
        SELECT 1 FROM admin_users 
        WHERE user_id = auth.uid()
    )
);

CREATE POLICY "Only admins can delete rankings" ON rankings FOR DELETE 
USING (
    EXISTS (
        SELECT 1 FROM admin_users 
        WHERE user_id = auth.uid()
    )
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_matches_event_id ON matches(event_id);
CREATE INDEX IF NOT EXISTS idx_matches_competitor1_id ON matches(competitor1_id);
CREATE INDEX IF NOT EXISTS idx_matches_competitor2_id ON matches(competitor2_id);
CREATE INDEX IF NOT EXISTS idx_matches_winner_id ON matches(winner_id);
CREATE INDEX IF NOT EXISTS idx_matches_match_date ON matches(match_date);
CREATE INDEX IF NOT EXISTS idx_rankings_profile_id ON rankings(profile_id);
CREATE INDEX IF NOT EXISTS idx_rankings_points ON rankings(points DESC);
CREATE INDEX IF NOT EXISTS idx_rankings_belt_category ON rankings(belt_category);
CREATE INDEX IF NOT EXISTS idx_rankings_weight_category ON rankings(weight_category);
