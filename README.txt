HOPEBRIDGE WEBSITE - START HERE

1. Unzip this folder (right-click the zip > Extract All).
2. Copy your logo into the folder  public\images  and name it  logo.png
   (turn on View > Show > File name extensions in File Explorer to check the name).
3. Double-click  setup-assets.bat   (makes the app icons and green placeholder pictures).
4. Double-click  run-site.bat       (installs and starts the website).
   Open the address it shows, usually http://localhost:5173
   (Node.js must be installed first: https://nodejs.org, choose LTS.)

To add the client's phone, email, address, team, cities and job details:
  open  src\config.ts  and fill in the empty values.

To add real photos: put them in public\images using the names
  hero-1.jpg to hero-4.jpg and service-1.jpg to service-4.jpg
Optional hero video: public\images\hero.mp4

To publish: upload everything (not node_modules or dist) to GitHub, then import the repo in Vercel.
