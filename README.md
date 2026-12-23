# Florisa Tissues website: how to put it live

1. Register florisatissues.com and florisatissues.in (if not already done) and buy basic web hosting.
2. Upload everything in this folder to the hosting's public folder (usually public_html), including the hidden .htaccess file.
3. Point both domains at that hosting and switch on SSL (https). .htaccess sends .in visitors to .com.
4. Set up the mailbox sales@florisatissues.com with your host or email provider.
5. Save leads (do this before launch):
   - Make a Google Sheet with headers: Date, Type, Name, Business, City, Phone, Product, Quantity.
   - Follow the steps at the top of lead-capture.gs.
   - Paste the web app URL into LEAD_ENDPOINT near the bottom of index.html.
   - Test one catalogue download and check that a row and an email arrive.

Without step 5 you only hear from a visitor if they press send in WhatsApp.
The catalogue form collects details before download, but someone who knows the file's address can still open it.

To replace an image, video or the catalogue later, upload it under a new file name and update index.html, so returning visitors do not see the old copy.
