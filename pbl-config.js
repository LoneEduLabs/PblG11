/* =====================================================================
   SHARED SETTINGS FOR ALL PBL DASHBOARDS
   One Google Sheet + one Apps Script Web App serve every PBL.
   Paste the Web App URL (ends with /exec) here. Nothing else to change.
   ===================================================================== */
window.PBL_SHARED = {
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbyfzyUF8efddFkgtdsWf4rr9ZV4sUMTsmJhRXutB7rt61XxmCuBhd1CF-2UcfaeWP6apw/exec',   /* ends with /exec */
  /* PBLs shown in Check My Project: id (as saved in the sheet) -> folder */
  PBLS: [
    {id:'Elective Cybersecurity',    name:'PBL-ELECTIVE-CYBERSECURITY',    folder:'cyber/',            icon:'🛡️'},
    {id:'Grade 11 Computer Studies', name:'PBL-GRADE 11-COMPUTER STUDIES', folder:'computer-studies/', icon:'📊'}
  ]
};
