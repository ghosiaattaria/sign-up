import supabase from './config.js'

let userName = document.getElementById('name')
let email = document.getElementById('exampleInputEmail1')
let password = document.getElementById('exampleInputPassword1')
let signupForm = document.getElementById('myForm')

async function register(e) {
  e.preventDefault()

  if (!userName.value.trim() || !email.value.trim() || !password.value.trim()) {
    console.error('Error: All fields are required!')
    alert('Please fill in all fields before signing up.')
    return
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email: email.value,
      password: password.value,
      options: {
        data: { userName: userName.value }
      }
    })

    if (error) {
      console.error('Signup error:', error.message)
      alert('Signup failed: ' + error.message)
      return
    }

    console.log('User data:', data)
    alert('Signup successful!')

  
    email.value = ''
    password.value = ''
    userName.value = ''
  } catch (err) {
    console.error('Unexpected error:', err)
    alert('Unexpected error occurred. Please try again.')
  }
}

signupForm.addEventListener('submit', register)
