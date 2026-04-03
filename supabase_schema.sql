-- Enable uuid-ossp extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create profiles table
CREATE TABLE public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    name TEXT,
    age INTEGER,
    gender TEXT,
    education TEXT,
    hobbies TEXT,
    goals TEXT,
    available_time TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create policies for profiles
CREATE POLICY "Users can view own profile" 
    ON public.profiles FOR SELECT 
    USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" 
    ON public.profiles FOR UPDATE 
    USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" 
    ON public.profiles FOR INSERT 
    WITH CHECK (auth.uid() = id);

-- Create confusions table
CREATE TABLE public.confusions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    input_text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.confusions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own confusions" 
    ON public.confusions FOR ALL 
    USING (auth.uid() = user_id);

-- Create ai_responses table
CREATE TABLE public.ai_responses (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    confusion_id UUID REFERENCES public.confusions(id) ON DELETE CASCADE NOT NULL,
    focus_more TEXT,
    focus_less TEXT,
    balance TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.ai_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own ai_responses"
    ON public.ai_responses FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM public.confusions 
            WHERE confusions.id = ai_responses.confusion_id AND confusions.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own ai_responses"
    ON public.ai_responses FOR INSERT
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.confusions 
            WHERE confusions.id = ai_responses.confusion_id AND confusions.user_id = auth.uid()
        )
    );

-- Create actionable_steps table
CREATE TABLE public.actionable_steps (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    response_id UUID REFERENCES public.ai_responses(id) ON DELETE CASCADE NOT NULL,
    step_text TEXT NOT NULL,
    is_completed BOOLEAN DEFAULT false NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.actionable_steps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own actionable_steps"
    ON public.actionable_steps FOR ALL
    USING (
        EXISTS (
            SELECT 1 FROM public.ai_responses
            JOIN public.confusions ON ai_responses.confusion_id = confusions.id
            WHERE ai_responses.id = actionable_steps.response_id AND confusions.user_id = auth.uid()
        )
    );

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, name)
  VALUES (new.id, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create profile on signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
