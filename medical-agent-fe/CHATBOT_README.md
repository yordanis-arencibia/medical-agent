# Medical Agent Frontend - Chatbot Component

This is a standalone Angular chatbot component designed to interact with a medical AI assistant backend.

## Features

- 🤖 **ChatGPT-like Interface**: Clean, modern chat interface similar to ChatGPT
- 🏥 **Medical Focus**: Specifically designed for medical consultations
- 🔄 **Real-time Communication**: Connects to backend API for LLM interactions
- 📱 **Responsive Design**: Works on desktop and mobile devices
- ⚡ **Standalone Component**: No external dependencies, fully self-contained

## Setup Instructions

### Prerequisites

Make sure you have the following installed:
- Node.js v20.19+ or v22.12+
- npm or yarn
- Angular CLI

### Installation

1. **Install dependencies:**
   ```bash
   cd medical-agent-fe
   npm install
   ```

2. **Environment Configuration:**
   
   The API URL is configured in `src/environments/environment.ts`:
   ```typescript
   export const environment = {
     production: false,
     apiUrl: 'http://localhost:3000'
   };
   ```

   For production, update `src/environments/environment.prod.ts`:
   ```typescript
   export const environment = {
     production: true,
     apiUrl: 'https://your-production-api.com'
   };
   ```

### Running the Application

1. **Start the development server:**
   ```bash
   npm start
   ```
   or
   ```bash
   ng serve
   ```

2. **Access the application:**
   Open your browser and navigate to `http://localhost:4200`

3. **Make sure your backend is running:**
   The chatbot expects your backend API to be running at `http://localhost:3000/chatbot/chat`

## Backend Integration

The chatbot service (`src/app/services/chatbot.service.ts`) handles communication with your NestJS backend:

### API Endpoint
- **URL:** `POST /chatbot/chat`
- **Request Body:**
  ```json
  {
    "message": "User's message here"
  }
  ```
- **Response:**
  ```json
  {
    "response": "AI assistant response",
    "relatedConditions": [
      {
        "disease": "Disease name",
        "symptoms": ["symptom1", "symptom2"],
        "similarity": 0.85
      }
    ]
  }
  ```

## Component Structure

```
src/app/
├── components/
│   └── chatbot/
│       ├── chatbot.component.ts
│       ├── chatbot.component.html
│       └── chatbot.component.scss
├── services/
│   └── chatbot.service.ts
└── environments/
    ├── environment.ts
    └── environment.prod.ts
```

### Key Files

- **`chatbot.component.ts`**: Main chatbot component logic
- **`chatbot.component.html`**: ChatGPT-inspired UI template
- **`chatbot.component.scss`**: Modern, responsive styling
- **`chatbot.service.ts`**: API communication service
- **`environment.ts`**: Environment configuration

## Features Details

### UI Components
- Message bubbles with user/assistant distinction
- Typing indicators during API calls
- Emoji avatars for visual appeal
- Timestamp display for each message
- Clear chat functionality
- Error handling with user-friendly messages

### Responsive Design
- Mobile-optimized layout
- Flexible message container
- Touch-friendly input controls
- Proper keyboard navigation

### Error Handling
- Network error handling
- API timeout handling
- User-friendly error messages
- Retry mechanisms

## Customization

### Styling
All styles are in `chatbot.component.scss`. Key variables:
- Colors: Modify gradient colors and theme colors
- Spacing: Adjust padding and margins
- Typography: Change fonts and sizes

### API Configuration
Update the service URL in `environment.ts` to match your backend endpoint.

### Message Format
The component expects the backend to return messages in the specified JSON format. Modify the interfaces in `chatbot.service.ts` if needed.

## Troubleshooting

### Common Issues

1. **CORS Errors**: Make sure your backend allows requests from `http://localhost:4200`
2. **API Connection**: Verify the backend is running on the correct port
3. **Node Version**: Ensure you're using Node.js v20.19+ or v22.12+

### Development Tips

- Use browser dev tools to monitor network requests
- Check the browser console for any JavaScript errors
- Verify environment variables are loaded correctly

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

## License

This project is part of the Medical Agent application.