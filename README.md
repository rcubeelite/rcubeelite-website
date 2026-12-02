RCUBE ELITE - Netlify deployment package

1. Sign in to Netlify.
2. Open https://app.netlify.com/drop
3. Drag the extracted folder containing index.html into the drop area.
4. After deployment, open Site configuration / Domain management and add rcubeelite.co.in.
5. Choose external DNS provider (keep DNS at GoDaddy).
6. Use the exact DNS records shown by Netlify for your site. For standard Netlify DNS, the common setup is:
   A      @      75.2.60.5
   CNAME  www    YOUR-SITE-NAME.netlify.app
   Confirm the current values in Netlify before saving, as the dashboard may provide customized records.
7. In GoDaddy DNS, edit only the website records required by Netlify. Do not delete MX, TXT, or other email verification records.
8. Wait for DNS verification and enable/confirm HTTPS in Netlify.

Important: The Netlify site name is created during deployment. Replace YOUR-SITE-NAME with the exact Netlify subdomain shown in your dashboard. Do not change nameservers unless you intentionally plan to move all DNS management.
