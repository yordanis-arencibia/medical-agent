# Medical Agent - AI-Powered Medical Assistant

A comprehensive medical assistant application that uses RAG (Retrieval-Augmented Generation) with OpenAI's GPT-3.5-turbo and vector embeddings to provide informed responses about medical symptoms and conditions.

## 🏗️ Architecture

This project consists of two main components:

- **Backend (medical-agent-be)**: NestJS API with MongoDB Atlas for vector embeddings
- **Frontend (medical-agent-fe)**: Angular application with responsive chat interface

### Technology Stack

**Backend:**
- NestJS (Node.js framework)
- MongoDB Atlas (Vector database)
- OpenAI API (GPT-3.5-turbo & text-embedding-ada-002)
- Mongoose (MongoDB ODM)
- TypeScript

**Frontend:**
- Angular 20
- TypeScript
- SCSS
- Responsive design

## 🚀 Features

### RAG Implementation
- **Vector Embeddings**: Uses OpenAI's `text-embedding-ada-002` to create embeddings for medical conditions
- **Similarity Search**: Finds the most relevant medical conditions based on user symptoms
- **Contextual Responses**: Provides AI responses enhanced with medical knowledge from the database
- **Medical Knowledge Base**: Contains 100+ medical conditions with associated symptoms

### Safety Features
- Always recommends consulting healthcare professionals
- Includes medical disclaimers in all responses
- Limits responses to health-related topics only
- Provides informational content, not definitive diagnoses

### User Interface
- Clean, modern chat interface
- Real-time messaging
- Message history
- Loading indicators
- Error handling
- Mobile-responsive design

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account
- OpenAI API key
- npm or yarn package manager

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd medical-agent
```

### 2. Backend Setup

```bash
cd medical-agent-be

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

Configure your `.env` file:

```env
# OpenAI Configuration
OPENAI_API_KEY=your-openai-api-key-here

# MongoDB Atlas Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/medical-agent?retryWrites=true&w=majority

# Application Configuration
PORT=3000
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../medical-agent-fe

# Install dependencies
npm install
```

Update the environment configuration in `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000'
};
```

### 4. Initialize Medical Data

The system needs to process and embed the medical conditions data:

```bash
cd medical-agent-be

# Start the backend server
npm run start:dev

# The embeddings will be automatically created on first run
# Or manually trigger via the embeddings endpoint
```

## 🏃‍♂️ Running the Application

### Start Backend Server

```bash
cd medical-agent-be
npm run start:dev
```

The backend server will be available at `http://localhost:3000`

### Start Frontend Application

```bash
cd medical-agent-fe
npm start
```

The frontend application will be available at `http://localhost:4200`

## 📚 API Documentation

### Chat Endpoint

**POST** `/chatbot/chat`

#### Request:
```json
{
  "message": "I have chest pain and shortness of breath, what could it be?"
}
```

#### Response:
```json
{
  "response": "Based on your symptoms of chest pain and shortness of breath, these could be related to several cardiovascular conditions such as Coronary Artery Disease or Myocardial Infarction. However, I strongly recommend seeking immediate medical attention for proper diagnosis and treatment.",
  "relatedConditions": [
    {
      "disease": "Coronary Artery Disease (CAD)",
      "symptom": "Chest pain (angina), shortness of breath, fatigue, heart attack."
    },
    {
      "disease": "Myocardial Infarction (Heart Attack)", 
      "symptom": "Severe chest pain, pain in the left arm, jaw, or back, shortness of breath, sweating, nausea."
    }
  ],
  "timestamp": "2025-10-17T10:30:00.000Z"
}
```

### Swagger Documentation

Full API documentation is available at: `http://localhost:3000/api`

## 🧪 Testing Examples

Here are comprehensive examples to test the vector search functionality:

### 1. Cardiovascular Symptoms

**Query:** "I have chest pain and shortness of breath"

**Expected Vector Matches:**
- Coronary Artery Disease (CAD)
- Myocardial Infarction (Heart Attack)
- Heart Failure
- Angina

**Test this:**
```bash
curl -X POST http://localhost:3000/chatbot/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "I have chest pain and shortness of breath"}'
```

### 2. Neurological Symptoms

**Query:** "sudden numbness in my face and trouble speaking"

**Expected Vector Matches:**
- Stroke
- Transient Ischemic Attack (TIA)
- Bell's Palsy

**Test this:**
```bash
curl -X POST http://localhost:3000/chatbot/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "sudden numbness in my face and trouble speaking"}'
```

### 3. Respiratory Symptoms

**Query:** "persistent cough with blood and weight loss"

**Expected Vector Matches:**
- Lung Cancer
- Tuberculosis
- Chronic Obstructive Pulmonary Disease (COPD)

### 4. Gastrointestinal Symptoms

**Query:** "severe abdominal pain and nausea after eating"

**Expected Vector Matches:**
- Gastroesophageal Reflux Disease (GERD)
- Peptic Ulcer Disease
- Gallstones

### 5. Endocrine Symptoms

**Query:** "extreme thirst, frequent urination, and fatigue"

**Expected Vector Matches:**
- Type 1 Diabetes
- Type 2 Diabetes
- Diabetes Insipidus

## 🔍 Vector Search Validation

To verify that the vector search is working correctly:

### 1. Check Embeddings in Database

```bash
# Connect to your MongoDB Atlas cluster and run:
db.diseaseembeddings.countDocuments()
# Should return ~100+ documents

# Check a sample document:
db.diseaseembeddings.findOne()
```

### 2. Test Frontend Integration

1. Open `http://localhost:4200`
2. Try the example queries above
3. Verify that:
   - Related conditions appear in the response
   - The AI response mentions the specific conditions found
   - The similarity search returns relevant medical conditions

### 3. Monitor Console Logs

The backend logs show the vector search process:

```
[ChatbotService] Processing chat request
[EmbeddingsService] Creating embedding for text: I have chest pain...
[ChatbotService] Found 3 similar conditions
[ChatbotService] Successfully received response from OpenAI
```

## 🎯 Demo Scenarios

### Scenario 1: Heart Attack Symptoms
**User Input:** "I'm having severe chest pain that radiates to my left arm and jaw, along with sweating and nausea"

**Expected Behavior:**
- Vector search finds: Myocardial Infarction, Angina, Coronary Artery Disease
- AI response emphasizes emergency medical attention
- Related conditions show heart-related diseases

### Scenario 2: Stroke Symptoms
**User Input:** "My face feels numb on one side and I can't speak clearly"

**Expected Behavior:**
- Vector search finds: Stroke, TIA, Bell's Palsy
- AI response recommends immediate emergency care
- Related conditions focus on neurological issues

### Scenario 3: Diabetes Symptoms
**User Input:** "I'm always thirsty and urinating frequently, plus I feel tired all the time"

**Expected Behavior:**
- Vector search finds: Type 1 Diabetes, Type 2 Diabetes
- AI response suggests blood sugar testing
- Related conditions show diabetes-related diseases

## 🔧 Troubleshooting

### Common Issues

1. **OpenAI API Key Issues**
   - Ensure your API key is valid and has sufficient credits
   - Check the `.env` file configuration

2. **MongoDB Connection Issues**
   - Verify your MongoDB Atlas connection string
   - Ensure IP whitelist includes your current IP
   - Check database user permissions

3. **Vector Search Not Working**
   - Verify embeddings were created: `db.diseaseembeddings.countDocuments()`
   - Check OpenAI API key for embeddings creation
   - Monitor backend console for embedding creation logs

4. **Frontend Not Connecting**
   - Ensure backend is running on port 3000
   - Check CORS configuration in backend
   - Verify environment.ts has correct API URL

### Debugging Vector Search

Add logging to see similarity scores:

```typescript
// In embeddings.service.ts, add logging to findSimilarChunkEmbedding
console.log('Similarity scores:', results.map(r => ({ 
  disease: r.disease, 
  score: r.score 
})));
```

## 📖 Medical Knowledge Base

The system includes 100+ medical conditions covering:

- **Cardiovascular**: Heart disease, hypertension, arrhythmias
- **Respiratory**: Asthma, COPD, pneumonia, lung cancer
- **Neurological**: Stroke, Alzheimer's, Parkinson's, epilepsy
- **Gastrointestinal**: GERD, IBS, liver disease, ulcers
- **Endocrine**: Diabetes, thyroid disorders, adrenal issues
- **Infectious**: COVID-19, influenza, tuberculosis, HIV
- **Oncological**: Various cancers and their symptoms
- **Autoimmune**: Lupus, rheumatoid arthritis, multiple sclerosis

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## ⚠️ Disclaimer

This medical assistant is for informational purposes only and should not replace professional medical advice, diagnosis, or treatment. Always seek the advice of qualified healthcare providers with any questions regarding medical conditions.

## 📞 Support

For technical support or questions:
- Create an issue in the GitHub repository
- Check the troubleshooting section above
- Review the API documentation at `http://localhost:3000/api`