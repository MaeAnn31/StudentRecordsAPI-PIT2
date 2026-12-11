import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://bebebspvdrmdhwrlwbro.supabase.co';

const SUPABASE_ANON_KEY =
  'sb_publishable_3MsX5aiZeJ8gUsJulJuIDA_n2JRBI9B';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);