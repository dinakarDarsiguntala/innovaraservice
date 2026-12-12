# Innovara Service — Enterprise Cloud & IT Solutions Website

Informational ReactJS website (no database required) for **Innovara Service**, showcasing all 10 enterprise cloud, productivity, cybersecurity, identity, and backup solutions with a built-in **Google Form** integration in the Contact Us section.

## Included Products & Solutions
1. **Google Workspace**
2. **Microsoft 365**
3. **Cloud Server**
4. **Zoho**
5. **AWS**
6. **Microsoft Azure**
7. **Cyber Secure**
8. **Acronis Backup Services**
9. **JumpCloud**
10. **GCP**

## Connect Your Google Form (No Database Required)
1. Go to [Google Forms](https://forms.google.com) and create a contact form with fields like Name, Company, Work Email, Phone, Product of Interest, and Message.
2. Click **Send** → **Embed HTML (`<>`)** and copy the `src` URL ending with `?embedded=true`.
3. Open `src/config/siteConfig.js`, paste your URL into `googleForm.embedUrl` (and `googleForm.directUrl`), and set `isConfigured: true`.
4. Update your email, phone, and office address in `src/config/siteConfig.js`.

## Run Locally
Requires [Node.js LTS](https://nodejs.org/):

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
