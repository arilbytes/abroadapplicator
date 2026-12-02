// Dropdown options for the UniProg Search Engine. Edit the lists here (later they can come from the API).
export const INTAKES = ['January', 'February', 'May', 'July', 'September', 'October']
export const NATIONALITIES = ['India', 'Nepal', 'Bangladesh', 'Pakistan', 'Sri Lanka', 'Nigeria', 'Other']
// States are listed per nationality. A nationality without a list here gets a disabled State dropdown.
export const STATES_BY_NATIONALITY = {
  India: [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
    'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
    'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh',
    'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
  ],
}