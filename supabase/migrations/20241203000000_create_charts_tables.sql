-- Create chart_data table
CREATE TABLE IF NOT EXISTS public.chart_data (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    chart_type TEXT NOT NULL,
    name TEXT NOT NULL,
    value INTEGER NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_chart_data_chart_type ON public.chart_data(chart_type);

-- Enable RLS (Row Level Security)
ALTER TABLE public.chart_data ENABLE ROW LEVEL SECURITY;

-- Create policies for secure access
CREATE POLICY "Enable read access for all users" ON public.chart_data
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for authenticated users only" ON public.chart_data
    FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users only" ON public.chart_data
    FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Enable delete for authenticated users only" ON public.chart_data
    FOR DELETE TO authenticated USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
CREATE TRIGGER update_chart_data_modtime
BEFORE UPDATE ON public.chart_data
FOR EACH ROW
EXECUTE FUNCTION update_modified_column();
