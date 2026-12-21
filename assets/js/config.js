/*
  LRMS-HIVE configuration
  ------------------------------------------------------------
  API_URL: paste the Web App URL from Apps Script
           (Deploy > New deployment > Web app > copy URL ending in /exec).
  Leave it empty ("") to run in DEMO MODE: the site uses built-in sample
  data and saves admin edits only in this browser (demo password: demo).
*/
window.HIVE_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbxFShMK5Lp6M91CeNR_ukLTGzKbk4U3IYqn5CO1pTB2scJZHEhwQDt_dl-o7fO0saly/exec",
  APP_VERSION: "2.3.0",
  // How long (minutes) the site trusts its saved copy before refreshing in the background.
  CACHE_MINUTES: 10
};
