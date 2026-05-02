import * as Yup from 'yup';

// I've bulked up the descriptions for each section here. 
// This not only gives the user more detailed instructions but also ensures each 
// section takes up a significant amount of vertical space on the screen.
export const SECTIONS = [
  { 
    id: 'section-a', 
    title: 'Section A — Personal Info', 
    description: 'Starting with the basics! Please provide your full name and a reliable email address. We use this information to create your profile and send you important updates. Make sure the name matches your official documents, as this will be used for certification purposes later. Your email address will also serve as your primary contact point for all future notifications from the Geometric Voyager system.',
    fields: [
      { name: 'firstName', text: 'First Name', placeholder: 'Enter first name', validator: 'required' },
      { name: 'lastName', text: 'Last Name', placeholder: 'Enter last name', validator: 'required' },
      { name: 'email', text: 'Email Address', placeholder: 'example@mail.com', validator: 'email' },
    ]
  },
  { 
    id: 'section-b', 
    title: 'Section B — Work Info', 
    description: 'We would love to know more about your professional background. Please enter your current company and your specific role or job title. This helps us understand the industry diversity of our users and allows us to provide more relevant technical content. If you are a freelancer or a student, feel free to mention that in the company field. We are building a community of creators from all walks of life, and your professional context adds great value to the platform.',
    fields: [
      { name: 'company', text: 'Company', placeholder: 'Acme Inc', validator: 'required' },
      { name: 'role', text: 'Role', placeholder: 'Developer', validator: 'required' },
    ]
  },
  { 
    id: 'section-c', 
    title: 'Section C — Contact', 
    description: 'Your physical coordination details are essential for our logistics team. Please provide a valid phone number and your current primary address. We use these details for any physical shipping of rewards or for direct support if required. Rest assured that we follow strict data privacy protocols; your address and phone number are stored securely and are never shared with third-party advertisers. Accuracy here is key to avoiding any shipping delays or communication gaps.',
    fields: [
      { name: 'phone', text: 'Phone', placeholder: '1234567890', validator: 'phone' },
      { name: 'address', text: 'Address', placeholder: '123 Main St', validator: 'required' },
    ]
  },
  { 
    id: 'section-d', 
    title: 'Section D — Identity', 
    description: 'Final step! Security is our top priority, so please choose a unique username and a strong, memorable password. Avoid using common words or birthdays for your password. Your username will be your public handle on the Geometric Voyager platform, so choose something that represents you well. Once you submit this form, your identity will be verified, and you will gain full access to all our 3D tools and community features. Welcome aboard!',
    fields: [
      { name: 'user', text: 'Username', placeholder: 'johndoe', validator: 'required' },
      { name: 'pass', text: 'Password', placeholder: '••••••••', validator: 'required' },
    ]
  }
];

// Dynamically generating initial values so we don't have to manually update them 
// if we add new fields to the SECTIONS array above.
export const initialValues = SECTIONS.reduce((acc, s) => {
  s.fields.forEach(f => acc[f.name] = '');
  return acc;
}, {});

// This is where the validation magic happens using Yup.
// I've kept it strict to ensure we get clean data.
export const validationSchema = Yup.object().shape({
  firstName: Yup.string()
    .matches(/^[A-Za-z\s]+$/, 'Only letters are allowed')
    .required('First name is required'),
  lastName: Yup.string()
    .matches(/^[A-Za-z\s]+$/, 'Only letters are allowed')
    .required('Last name is required'),
  email: Yup.string()
    .email('Invalid email')
    .required('Email is required'),
  company: Yup.string().required('Company is required'),
  role: Yup.string().required('Role is required'),
  phone: Yup.string()
    .matches(/^[0-9]+$/, 'Digits only')
    .min(10, 'Phone must be at least 10 digits')
    .required('Phone is required'),
  address: Yup.string().required('Address is required'),
  user: Yup.string().required('Username is required'),
  pass: Yup.string().required('Password is required'),
});
