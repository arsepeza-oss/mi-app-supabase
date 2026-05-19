import { createClient } from '@supabase/supabase-js'

// !!! REEMPLAZA ESTOS TEXTOS CON TUS PROPIAS CLAVES DE SUPABASE !!!
const supabaseUrl = 'https://fgpoovkomzwvmbfkqnta.supabase.co' 
const supabaseKey = 'sb_publishable_h0YC2gE657oVeUqmE11Pxw_EoQpSSfI'

const supabase = createClient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
  const { data, error } = await supabase
    .from('Estudiantes')
    .select('*')

  if (error) {
    console.log('Error:', error)
  } else {
    console.log('Datos:', data)
  }
}

obtenerEstudiantes()