-- Insert sample events
INSERT INTO public.events (name, description, event_date, location, registration_start_date, registration_end_date, max_participants, entry_fee, status) VALUES
('CIJJ Championship 2025', 'Campeonato principal do Circuito Interior de Jiu Jitsu', '2025-03-15', 'Ginásio Municipal de São Paulo', '2025-01-15', '2025-03-10', 200, 80.00, 'registration_open'),
('Copa CIJJ Primavera', 'Torneio de primavera para todas as faixas', '2025-04-20', 'Centro de Convenções Rio de Janeiro', '2025-02-20', '2025-04-15', 150, 60.00, 'upcoming'),
('CIJJ Open 2025', 'Torneio aberto para competidores de todo o Brasil', '2025-05-25', 'Arena Esportiva Brasília', '2025-03-25', '2025-05-20', 300, 100.00, 'upcoming');

-- Insert sample photos
INSERT INTO public.photos (title, description, image_url, photographer, is_featured) VALUES
('Abertura do CIJJ Championship 2024', 'Cerimônia de abertura do campeonato principal', '/placeholder.svg?height=400&width=600', 'João Silva', true),
('Final da Faixa Preta', 'Momento decisivo da final da categoria faixa preta', '/placeholder.svg?height=400&width=600', 'Maria Santos', true),
('Pódio Feminino', 'Premiação da categoria feminina', '/placeholder.svg?height=400&width=600', 'Carlos Oliveira', false),
('Competidores Mirins', 'Jovens atletas em ação', '/placeholder.svg?height=400&width=600', 'Ana Costa', false);
