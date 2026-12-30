# Projects Section - Detailed Documentation

## Overview
The Projects Section showcases 4 featured projects from Ahmad Raza Qadri's GitHub portfolio, each demonstrating expertise in different technology domains.

## Implementation Details

### Project Card Structure
Each project card includes:
- **Project Number** (01-04) - Large watermark background
- **Category Tag** - Technology domain classification
- **Title** - Bold, prominent project name
- **Description** - Detailed explanation of features and architecture
- **Tech Stack** - Interactive pill-style tags
- **Architecture Metrics** - 3 key technical specifications
- **GitHub Link Button** - View repository or status indicator

### Visual Design Features
- **Corner Brackets**: Gold L-brackets at all four corners
- **Top Border Flare**: Gradient gold line across top edge
- **Hover Effects**: Border color changes from brown to gold
- **Smooth Animations**: Framer Motion powered transitions
- **ScrollStack Effect**: Cards stack and scale as user scrolls

---

## Project 01: RAG-Based AI Chatbot

### Technical Details
- **Repository**: https://github.com/Ahmad-Khokhar-789/AI_Chatbot
- **Primary Language**: TypeScript
- **Architecture**: RAG (Retrieval-Augmented Generation)
- **Domain**: AI / Conversational Platform

### Description
Intelligent AI chatbot leveraging Retrieval-Augmented Generation (RAG) architecture for context-aware conversations. Built with TypeScript for type-safe development and advanced NLP capabilities for accurate, real-time responses.

### Technology Stack
- TypeScript
- RAG Architecture
- NLP (Natural Language Processing)
- AI/ML
- Conversational AI
- Real-time Processing

### Key Metrics
| Metric | Value |
|--------|-------|
| ARCHITECTURE | RAG (Retrieval-Augmented) |
| FRAMEWORK | TypeScript |
| CAPABILITY | Context-Aware AI |

### Key Features
- **RAG Architecture**: Combines retrieval and generation for enhanced accuracy
- **Context-Aware**: Maintains conversation context across multiple interactions
- **Type Safety**: TypeScript ensures robust, error-free code
- **NLP Powered**: Advanced natural language understanding
- **Real-time**: Instant response generation

---

## Project 02: Law Firm Case Management System

### Technical Details
- **Repository**: 🔒 Private (In Active Development)
- **Primary Languages**: TypeScript (72.6%), JavaScript (2.5%), HTML/CSS (19.4%), Shell (1.1%), Dockerfile (0.1%)
- **Architecture**: Full-Stack Web Application
- **Domain**: Legal-Tech / Full-Stack Platform

### Description
Modern full-stack web application engineered for comprehensive law firm operations management. Features case tracking, invoice management with automated reminders, and secure document handling. Currently in active development with private repository access.

### Technology Stack
- TypeScript
- JavaScript
- HTML/CSS
- Shell
- Dockerfile
- Case Management System
- Invoice System
- Document Security

### Key Metrics
| Metric | Value |
|--------|-------|
| STATUS | Working on it (Private) |
| STACK | Full-Stack TypeScript |
| FEATURES | Case & Invoice Mgmt |

### Key Features from Screenshot
- **Case Management**: Keep cases organized and easily accessible
- **Invoice Tracking**: Create invoices and get reminders for hearings
- **Criminal Records**: Track criminals and all associated records
- **Document Security**: Secure document handling and storage
- **Full-Stack Implementation**: Complete TypeScript-based solution
- **Docker Support**: Containerized deployment ready

### Special Implementation
- Button shows "WORKING ON IT 🔒" instead of GitHub link
- Cursor changes to 'not-allowed' on hover
- Button has reduced opacity (60%) to indicate unavailable state
- Click events are prevented via onClick handler

---

## Project 03: Blood Group Detector (ML Model)

### Technical Details
- **Repository**: https://github.com/Ahmad-Khokhar-789/Blood_Group_Detector_By_Fingerprint_ML_Model
- **Primary Language**: Python
- **Architecture**: Machine Learning Classification Model
- **Domain**: Machine Learning / Biometric AI

### Description
Innovative machine learning model that detects blood groups through fingerprint analysis. Implements advanced ML algorithms for biometric pattern recognition with a user-friendly GUI interface for easy interaction and real-time predictions.

### Technology Stack
- Python
- Machine Learning
- Biometric Analysis
- Pattern Recognition
- GUI Development
- Data Processing

### Key Metrics
| Metric | Value |
|--------|-------|
| MODEL TYPE | ML Classification |
| INPUT | Fingerprint Biometrics |
| OUTPUT | Blood Group Detection |

### Key Features
- **ML Classification**: Advanced machine learning model for accurate predictions
- **Fingerprint Analysis**: Uses biometric fingerprint patterns as input
- **Real-time Detection**: Instant blood group identification
- **GUI Interface**: User-friendly graphical interface (Blood_Group_GUI.py)
- **Pattern Recognition**: Complex biometric pattern analysis
- **Dataset Included**: Complete training dataset (dataset_blood_group)
- **Model Training**: Comprehensive training and evaluation script

### Project Files
- `Blood_Group_GUI.py` - Graphical user interface
- `Model_Training+Evaluation.py` - ML model training and evaluation
- `dataset_blood_group/` - Training dataset directory

---

## Project 04: AI Resume Analyzer

### Technical Details
- **Repository**: https://github.com/Ahmad-Khokhar-789/Resume-Analyser
- **Primary Language**: JavaScript, Python
- **Architecture**: Full-Stack with AI Integration
- **Domain**: AI / Recruitment Automation
- **AI Engine**: OpenAI GPT-4o

### Description
Intelligent resume analysis system powered by OpenAI GPT-4o that helps recruiters rank and evaluate candidates efficiently. Features multi-resume upload support, automatic candidate ranking, job-requirement scoring, user authentication, admin dashboard, and Docker deployment support.

### Technology Stack
- React 18
- FastAPI (Python)
- OpenAI GPT-4o
- PostgreSQL
- Docker & Docker Compose
- TailwindCSS
- JWT Authentication
- SQLAlchemy ORM
- Axios

### Key Metrics
| Metric | Value |
|--------|-------|
| AI ENGINE | OpenAI GPT-4o |
| DEPLOYMENT | Docker Compose |
| ANALYSIS | Automated Ranking |

### Key Features

#### Frontend (React)
- Drag & drop PDF/DOCX file upload
- Interactive user interface with TailwindCSS
- Real-time analysis results display
- Admin dashboard for user management
- Responsive design

#### Backend (FastAPI)
- FastAPI REST API
- OpenAI GPT-4o integration
- PostgreSQL database with SQLAlchemy ORM
- JWT authentication & authorization
- Automatic candidate ranking algorithm
- Score-based evaluation system

#### Deployment
- Docker Compose orchestration
- Containerized services (Frontend, Backend, Database)
- Nginx reverse proxy
- Environment-based configuration
- One-command deployment: `docker compose up -d`

#### API Documentation
- Swagger UI: `http://localhost:8000/api/docs`
- ReDoc: `http://localhost:8000/api/redoc`
- Interactive API testing

### How It Works
1. **Upload Resumes**: Recruiters upload multiple PDF/DOCX resumes
2. **Job Description**: Enter role requirements and desired skills
3. **AI Analysis**: GPT-4o analyzes each resume against job requirements
4. **Automatic Ranking**: Candidates ranked by score and fit
5. **Detailed Results**: View scores, rankings, and AI-generated insights

### Environment Setup
Required environment variables:
- `DB_PASSWORD` - PostgreSQL password
- `OPENAI_API_KEY` - OpenAI API key (required)
- `SECRET_KEY` - JWT secret key (32 characters)

### Project Structure
```
resume-analyzer/
├── docker-compose.yml
├── .env
├── project/
│   ├── backend/
│   │   ├── app/
│   │   │   ├── main.py
│   │   │   ├── models/
│   │   │   ├── routers/
│   │   │   ├── services/
│   │   │   └── schemas/
│   │   └── Dockerfile
│   └── frontend/
│       ├── src/
│       │   ├── pages/
│       │   ├── components/
│       │   └── services/
│       └── Dockerfile
```

---

## Technical Implementation

### ScrollStack Component
The projects use a custom `ScrollStack` component for cinematic card stacking effect:

```typescript
<ScrollStack
  itemDistance={20}
  itemScale={0.035}
  itemStackDistance={28}
  stackPosition="15%"
  scaleEndPosition="6%"
  baseScale={0.88}
  useWindowScroll={true}
>
```

**Parameters:**
- `itemDistance`: Spacing between cards (20px)
- `itemScale`: Scale increment per card (0.035)
- `itemStackDistance`: Vertical stack distance (28px)
- `stackPosition`: Where stacking begins (15% from top)
- `scaleEndPosition`: Where scaling ends (6%)
- `baseScale`: Initial scale of cards (0.88 = 88%)
- `useWindowScroll`: Uses window scroll events

### Dynamic Button Logic
```typescript
<a
  href={project.githubUrl}
  onClick={(e) => {
    if (project.githubUrl === '#') {
      e.preventDefault();
    }
  }}
  className={`... ${project.githubUrl === '#' ? 'cursor-not-allowed opacity-60' : ''}`}
>
  <span>{project.githubUrl === '#' ? 'WORKING ON IT' : 'VIEW ON GITHUB'}</span>
  <span>{project.githubUrl === '#' ? '🔒' : '↗'}</span>
</a>
```

### Responsive Grid Layout
- **Desktop (lg)**: 12-column grid
  - Left column: 7 cols (project info)
  - Right column: 5 cols (metrics & button)
- **Mobile**: Single column stack

### Color Palette
- **Primary Gold**: `#D4AF37`
- **Secondary Brown**: `#8C6D4F`
- **Background Black**: `#0E0C0A`, `#120F0C`
- **Text Cream**: `#E8DFD8`, `#EAD8C7`
- **Hover Gold**: `#F7E7C4`

---

## Browser Compatibility
✅ Chrome/Edge (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations
- Lazy loading with React
- Optimized Framer Motion animations
- CSS GPU acceleration with transforms
- Efficient scroll event handling
- Minimal re-renders with proper React keys

## Accessibility
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus states on all interactive elements
- Sufficient color contrast ratios

---

## Future Enhancements
1. Add project thumbnail images
2. Implement project filtering by technology
3. Add "Live Demo" links for deployed projects
4. Include project statistics (stars, forks, watchers)
5. Add project timeline/completion dates
6. Implement search functionality
7. Add "View More Projects" link to GitHub profile

---

**Last Updated**: January 2025  
**Status**: ✅ Complete and Production Ready
