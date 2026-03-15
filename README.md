
  # E-commerce website design

  This is a code bundle for E-commerce website design. The original project is available at https://www.figma.com/design/ijizGYvcONalG598G9ye3X/E-commerce-website-design.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.

  ## OTP API Integration

  Create `.env` from `.env.example` and set:

  - `VITE_API_BASE_URL` (example: `http://localhost:4000`)

  Required auth endpoints:

  - `POST /auth/phone/request-otp` body: `{ "phone": "+916386051996" }`
    - response: `{ "message": "OTP sent" }`
  - `POST /auth/phone/verify-otp` body: `{ "phone": "+916386051996", "otp": "123456" }`
    - response: `{ "id": "user_1", "name": "Kunal", "phone": "+916386051996", "authProvider": "phone" }`
  
