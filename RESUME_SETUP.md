# Resume Download Setup

## Current Status
✅ Resume download button is configured and ready
✅ Button will trigger automatic download when PDF is added
✅ Download filename: `Ahmad_Raza_Qadri_Resume.pdf`

## How to Add Your Resume

### Option 1: Copy Your Resume PDF (Easiest)
```bash
# Copy your resume to the public folder
cp /path/to/your/resume.pdf "/home/ahmad-kokhar/portfolio cloning/cinematic-portfolio/public/resume.pdf"
```

### Option 2: Manual Copy
1. Locate your resume PDF file
2. Copy it to: `/home/ahmad-kokhar/portfolio cloning/cinematic-portfolio/public/resume.pdf`
3. Make sure the filename is exactly `resume.pdf`

### Option 3: Using File Manager
1. Open your file manager
2. Navigate to your resume PDF
3. Copy the file
4. Paste it into: `portfolio cloning/cinematic-portfolio/public/`
5. Rename it to: `resume.pdf`

## How It Works

When users click **"DOWNLOAD RESUME"** button:
1. Browser automatically downloads the file
2. Downloaded filename: `Ahmad_Raza_Qadri_Resume.pdf`
3. No page redirect or new tab opening
4. Clean, professional download experience

## Code Implementation

The button is located in `src/components/HeroSection.tsx`:

```tsx
<motion.a
  href="/resume.pdf"
  download="Ahmad_Raza_Qadri_Resume.pdf"
  ...
>
  <span>DOWNLOAD RESUME</span>
  <span>↓</span>
</motion.a>
```

**Key Attributes:**
- `href="/resume.pdf"` - Points to public/resume.pdf
- `download="Ahmad_Raza_Qadri_Resume.pdf"` - Custom download filename
- No `target="_blank"` - Downloads instead of opening

## Resume Requirements

### File Specifications
- **Format**: PDF (recommended)
- **Filename**: `resume.pdf` (in public folder)
- **Size**: Under 2MB (for fast loading)
- **Pages**: 1-2 pages recommended
- **Quality**: High resolution (300 DPI)

### Content Checklist
- [ ] Your name: Ahmad Raza Qadri
- [ ] Contact: 0315-7235070
- [ ] Email: akgaming786yt@gmail.com
- [ ] GitHub: https://github.com/Ahmad-Khokhar-789
- [ ] LinkedIn: https://linkedin.com/in/ahmad-raza123
- [ ] All experience from Capregsoft and ContactPro BPO
- [ ] Education: Virtual University - Data Science
- [ ] Skills: Python, JavaScript, HTML/CSS, Docker, AI/ML
- [ ] Projects: RAG Chatbot, Law Firm System, Blood Group ML, Resume Analyzer

## Testing the Download

### After adding your resume:

1. **Build the project:**
   ```bash
   cd "/home/ahmad-kokhar/portfolio cloning/cinematic-portfolio"
   npm run build
   ```

2. **Test locally:**
   ```bash
   npm run dev
   ```
   Then visit http://localhost:5173 and click "DOWNLOAD RESUME"

3. **Verify:**
   - File downloads automatically
   - Filename is `Ahmad_Raza_Qadri_Resume.pdf`
   - File opens correctly in PDF reader
   - All content is visible and formatted properly

## Troubleshooting

### Button doesn't download
**Solution:** Make sure file exists at `public/resume.pdf`
```bash
ls -lh "/home/ahmad-kokhar/portfolio cloning/cinematic-portfolio/public/resume.pdf"
```

### Wrong filename downloads
**Solution:** Check the `download` attribute is set correctly in HeroSection.tsx

### File not found (404)
**Solution:** Rebuild the project
```bash
npm run build
npm run dev
```

### File is too large
**Solution:** Compress your PDF
```bash
# Install ghostscript
sudo apt-get install ghostscript

# Compress PDF
gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook \
   -dNOPAUSE -dQUIET -dBATCH \
   -sOutputFile=resume_compressed.pdf resume_original.pdf
```

## Alternative: Multiple Resume Versions

If you want to offer different resume versions:

### 1. Add multiple PDFs to public folder:
```
public/
├── resume.pdf                    # General resume
├── resume-technical.pdf          # Technical focused
├── resume-business-dev.pdf       # Business development focused
```

### 2. Update button to show options:
Create a dropdown or multiple buttons in HeroSection.tsx

## Production Deployment

### Before deploying:
1. ✅ Add your resume to `public/resume.pdf`
2. ✅ Test download locally
3. ✅ Verify PDF quality and content
4. ✅ Check file size (< 2MB)
5. ✅ Build project: `npm run build`
6. ✅ Deploy to Vercel/Netlify

### After deploying:
1. Visit your live site
2. Click "DOWNLOAD RESUME"
3. Verify download works in production
4. Test on different devices/browsers

## Security Best Practices

✅ **DO:**
- Use PDF format (can't be easily edited)
- Keep file size reasonable
- Update resume regularly
- Remove sensitive information if needed

❌ **DON'T:**
- Include social security numbers
- Include full address (city is enough)
- Include references without permission
- Use Word documents (can be edited)

## Current File Location

Your resume should be at:
```
/home/ahmad-kokhar/portfolio cloning/cinematic-portfolio/public/resume.pdf
```

This will be accessible at:
- **Local**: http://localhost:5173/resume.pdf
- **Production**: https://yourdomain.com/resume.pdf

## Example Command to Add Resume

```bash
# If your resume is in Downloads folder:
cp ~/Downloads/Ahmad_Resume.pdf "/home/ahmad-kokhar/portfolio cloning/cinematic-portfolio/public/resume.pdf"

# Or if it's on Desktop:
cp ~/Desktop/Ahmad_Resume.pdf "/home/ahmad-kokhar/portfolio cloning/cinematic-portfolio/public/resume.pdf"

# Then verify:
ls -lh "/home/ahmad-kokhar/portfolio cloning/cinematic-portfolio/public/resume.pdf"
```

---

## ⚡ Quick Setup (Do This Now!)

```bash
# 1. Navigate to portfolio folder
cd "/home/ahmad-kokhar/portfolio cloning/cinematic-portfolio"

# 2. Copy your resume PDF here (replace /path/to/your/resume.pdf)
cp /path/to/your/resume.pdf ./public/resume.pdf

# 3. Verify it's there
ls -lh ./public/resume.pdf

# 4. Test it
npm run dev
# Visit http://localhost:5173 and click DOWNLOAD RESUME
```

---

**Status**: ⏳ Waiting for resume PDF to be added  
**Next Step**: Copy your resume PDF to `public/resume.pdf`  
**Once Added**: Test download, then deploy! 🚀
