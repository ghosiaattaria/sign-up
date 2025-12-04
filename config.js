import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://aqkodhtpdlzmnijrrbdz.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFxa29kaHRwZGx6bW5panJyYmR6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1ODY0ODYsImV4cCI6MjA4MDE2MjQ4Nn0.xRS8ZWVtKK9nhs1Rveyce1sBkamqOGHcojDDpS8exhI'
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase












