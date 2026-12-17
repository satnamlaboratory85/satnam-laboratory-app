SATNAM LABORATORY PWA UPGRADE

Files:
- index.html: updated main page with manual catalogue management, Excel/CSV upload, and NABL centre directory.
- app.js: Firebase catalogue, booking, admin, import and directory logic.
- firestore.rules: Firestore rules including the nabl_centres collection.
- satnam-catalog-template.csv: example import file.

IMPORTANT BEFORE DEPLOYMENT
1. Back up your current GitHub files.
2. Replace index.html and app.js in the repository with these files.
3. Confirm firebase-config.js exports the correct firebaseConfig and ADMIN_UID.
4. Publish firestore.rules in Firebase Console > Firestore Database > Rules.
5. Deploy the updated site and test admin login.

Excel/CSV columns:
type,name,category,sampleType,mrp,price,details,active

Example:
tests,CBC,Haematology,EDTA Blood,500,300,Complete blood count,true
packages,Basic Health Check-up,Package,,2299,1499,"FBS; CBC; LFT",true

- type must be tests or packages.
- name is required.
- active accepts true/false, yes/no, 1/0.
- Import adds new records; it does not overwrite existing records.
- XLSX support uses the SheetJS browser library from jsDelivr, so an internet connection is required to read Excel files.
- Only mark NABL directory records verified after checking current NABL records and documented centre status.
- Do not put patient reports, diagnoses or sensitive health information in the public directory.
